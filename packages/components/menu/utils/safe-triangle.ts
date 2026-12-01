type Point = Pick<MouseEvent, 'clientX' | 'clientY'>;

interface SafeTriangle {
  owner: HTMLElement;
  level: HTMLElement;
  parentItem?: HTMLElement;
  contains: (point: Point) => boolean;
  stop: (event?: MouseEvent, resumeHover?: boolean) => void;
  deferred?: { item: HTMLElement; enter: (event: MouseEvent) => void };
}

const triangles = new WeakMap<object, SafeTriangle>();
type Neighbors = { back?: HTMLElement; forward?: HTMLElement };
type Direction = keyof Neighbors;
const sharedPreviewOwners = new WeakMap<HTMLElement, HTMLElement>();
const directions: Direction[] = ['back', 'forward'];

function corridor(origin: Point, rect: DOMRect) {
  if (!rect.width || !rect.height) return;
  const horizontalGap = Math.max(rect.left - origin.clientX, origin.clientX - rect.right, 0);
  const verticalGap = Math.max(rect.top - origin.clientY, origin.clientY - rect.bottom, 0);
  if (!horizontalGap && !verticalGap) return;

  const horizontal = horizontalGap > verticalGap;
  const along = (point: Point) => (horizontal ? point.clientX : point.clientY);
  const across = (point: Point) => (horizontal ? point.clientY : point.clientX);
  const near = horizontal ? rect.left : rect.top;
  const far = horizontal ? rect.right : rect.bottom;
  const edge = along(origin) < near ? near : far;
  const lower = horizontal ? rect.top : rect.left;
  const upper = horizontal ? rect.bottom : rect.right;
  const apex = along(origin);
  const start = across(origin);

  return {
    contains(point: Point) {
      const fraction = (along(point) - apex) / (edge - apex);
      const cross = across(point);
      return (
        fraction >= 0 &&
        fraction <= 1 &&
        cross >= start + (lower - start) * fraction - 1 &&
        cross <= start + (upper - start) * fraction + 1
      );
    },
    outline() {
      const vertices = [
        [apex, start],
        [edge, lower],
        [edge, upper],
      ];
      const coordinates = vertices.map(([axis, cross]) =>
        horizontal ? `${axis}px ${cross}px` : `${cross}px ${axis}px`,
      );
      return `polygon(${coordinates.join(', ')})`;
    },
  };
}

function areasFrom(origin: Point, neighbors: Neighbors) {
  const area = (target?: HTMLElement) => target && corridor(origin, target.getBoundingClientRect());
  return { back: area(neighbors.back), forward: area(neighbors.forward) };
}

/** The pointer determines hover intent; the underlying DOM still receives all native events. */
export function createSafeTriangle(menu: object) {
  let previews: Partial<Record<Direction, HTMLElement>> = {};

  const paintPreview = (owner: HTMLElement, areas: Partial<Record<Direction, ReturnType<typeof corridor>>>) => {
    for (const direction of directions) {
      const preview = previews[direction];
      if (!preview) continue;
      const area = areas[direction];
      sharedPreviewOwners.set(preview, owner);
      preview.hidden = !area;
      if (area) preview.style.clipPath = area.outline();
    }
  };

  const clearPreview = (owner: HTMLElement) => {
    for (const preview of Object.values(previews)) {
      if (preview && sharedPreviewOwners.get(preview) === owner) {
        preview.hidden = true;
        sharedPreviewOwners.delete(preview);
      }
    }
  };

  const cancel = (owner: HTMLElement) => {
    const active = triangles.get(menu);
    if (active && active.owner === owner) active.stop();
    clearPreview(owner);
  };

  const leave = (
    owner: HTMLElement,
    level: HTMLElement,
    neighbors: Neighbors,
    origin: Point,
    event: MouseEvent,
    close: (e: MouseEvent) => void,
  ) => {
    if (!origin || !level || !event.relatedTarget) return false;
    const current = triangles.get(menu);
    if (current?.level === level && current.contains(event)) return true;
    // Keep both corridors anchored to the last point inside the source.
    const areas = areasFrom(origin, neighbors);
    const contains = (point: Point) => !!(areas.back?.contains(point) || areas.forward?.contains(point));
    if (!contains(event)) return false;

    current?.stop(event);
    const doc = owner.ownerDocument;
    const view = doc.defaultView;
    let lastPoint = event;
    const triangle: SafeTriangle = {
      owner,
      level,
      parentItem: neighbors.back,
      contains,
      stop(event, resumeHover) {
        triangles.delete(menu);
        clearPreview(owner);
        doc.removeEventListener('mousemove', move, true);
        doc.removeEventListener('pointerdown', end, true);
        doc.removeEventListener('mouseleave', invalidate);
        view?.removeEventListener('scroll', invalidate, true);
        view?.removeEventListener('resize', invalidate);
        view?.removeEventListener('blur', invalidate);
        if (!event) return;
        close(event);
        const deferred = triangle.deferred;
        if (resumeHover && deferred?.item.contains(event.target as Node)) deferred.enter(event);
      },
    };

    function arrived(event: MouseEvent) {
      const node = event.target as Node;
      if (neighbors.back?.contains(node)) {
        triangle.stop(owner.parentElement === level ? event : undefined);
        return true;
      }
      const returnedToOwner = owner.parentElement === level && owner.contains(node);
      if (!returnedToOwner && !neighbors.forward?.contains(node)) return false;
      triangle.stop();
      return true;
    }

    function move(event: MouseEvent) {
      if (arrived(event)) return;
      if (triangle.contains(event)) {
        lastPoint = event;
      } else {
        triangle.stop(event, true);
      }
    }

    function end(event: PointerEvent) {
      if (!arrived(event)) triangle.stop(event, true);
    }

    function invalidate() {
      triangle.stop(lastPoint);
    }

    paintPreview(owner, areas);
    triangles.set(menu, triangle);
    doc.addEventListener('mousemove', move, { capture: true, passive: true });
    doc.addEventListener('pointerdown', end, true);
    doc.addEventListener('mouseleave', invalidate);
    view?.addEventListener('scroll', invalidate, true);
    view?.addEventListener('resize', invalidate);
    view?.addEventListener('blur', invalidate);
    return true;
  };

  return {
    leave,
    cancel,
    clearPreview,
    preparePreview(owner: HTMLElement) {
      previews = {};
      for (const direction of directions) {
        previews[direction] = owner?.ownerDocument.querySelector<HTMLElement>(
          `[data-menu-path-preview="${direction}"]`,
        );
      }
    },
    preview(owner: HTMLElement, neighbors: Neighbors, point: Point) {
      if (!point || (!previews.back && !previews.forward) || triangles.has(menu)) return;
      paintPreview(owner, areasFrom(point, neighbors));
    },
    isActive: () => triangles.has(menu),
    protectsChild(panel: HTMLElement, event: MouseEvent) {
      const active = triangles.get(menu);
      return !!(active && panel?.contains(active.owner) && active.contains(event));
    },
    defer(item: HTMLElement, event: MouseEvent, enter: (event: MouseEvent) => void) {
      const active = triangles.get(menu);
      if (
        !active ||
        !item ||
        item.contains(active.parentItem) ||
        item === active.owner ||
        (item.parentElement !== active.level &&
          item.parentElement !== active.parentItem?.closest('li')?.parentElement) ||
        !active.contains(event)
      )
        return false;
      active.deferred = { item, enter };
      return true;
    },
  };
}
