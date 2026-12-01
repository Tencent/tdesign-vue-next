import type { InjectionKey, Ref } from 'vue';

type Point = Pick<MouseEvent, 'clientX' | 'clientY'>;
type EnterItem = (event: MouseEvent) => void;
const SIBLING_HOVER_REST_MS = 300;

interface SafeTriangle {
  owner: HTMLElement;
  level: HTMLElement;
  contains: (point: Point) => boolean;
  clear: () => void;
  close: (event: MouseEvent) => void;
  defer: (item: HTMLElement, event: MouseEvent, enter: EnterItem) => boolean;
}

const triangles = new WeakMap<object, SafeTriangle>();
type Neighbors = { back?: HTMLElement; forward?: HTMLElement };
type Preview = (owner: HTMLElement, areas?: ReturnType<typeof areasFrom>) => void;
export const menuTrianglePreviewKey: InjectionKey<Preview> = Symbol('menuTrianglePreview');

// A MenuGroup wraps sibling items without introducing another popup level.
export function getMenuLevel(item?: HTMLElement) {
  return item?.closest('ul') ?? item?.parentElement;
}

type Vertex = [x: number, y: number];

function triangleToEdge(apex: Vertex, a: Vertex, b: Vertex) {
  const axis = a[0] === b[0] ? 0 : 1;
  const cross = 1 - axis;
  const distance = a[axis] - apex[axis];
  const lower = Math.min(a[cross], b[cross]) - apex[cross];
  const upper = Math.max(a[cross], b[cross]) - apex[cross];

  return (point: Vertex) => {
    const fraction = (point[axis] - apex[axis]) / distance;
    const offset = point[cross] - apex[cross];
    return fraction >= 0 && fraction <= 1 && offset >= lower * fraction - 1 && offset <= upper * fraction + 1;
  };
}

type Bounds = Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>;

function corridor({ clientX: x, clientY: y }: Point, { left, right, top, bottom }: Bounds) {
  const outsideX = x < left || x > right;
  const outsideY = y < top || y > bottom;
  if (left >= right || top >= bottom || (!outsideX && !outsideY)) return;

  // Trace the facing edge(s) in order. From a diagonal approach either edge can be reached first.
  const nearX = x < left ? left : right;
  const nearY = y < top ? top : bottom;
  const boundary: Vertex[] = [];
  if (outsideX) boundary.push([nearX, y < top ? bottom : top]);
  boundary.push([nearX, nearY]);
  if (outsideY) boundary.push([x < left ? right : left, nearY]);

  const apex: Vertex = [x, y];
  const triangles = boundary.slice(1).map((end, i) => triangleToEdge(apex, boundary[i], end));
  return {
    contains(point: Point) {
      const vertex: Vertex = [point.clientX, point.clientY];
      return triangles.some((contains) => contains(vertex));
    },
    outline() {
      const coordinates = [apex, ...boundary].map(([x, y]) => `${x}px ${y}px`);
      return `polygon(${coordinates.join(', ')})`;
    },
  };
}

function returnTarget(item: HTMLElement, level: HTMLElement): Bounds | undefined {
  const { left, right, top, bottom, width, height } = item.getBoundingClientRect();
  const side = level?.closest('[data-popper-placement]')?.getAttribute('data-popper-placement')?.split('-')[0];
  // Aim at the near third of a wide item, with at least one item thickness of room to return.
  const horizontalDepth = Math.min(width, Math.max(height, width / 3));
  const verticalDepth = Math.min(height, Math.max(width, height / 3));
  switch (side) {
    case 'right':
      return { left: right - horizontalDepth, right, top, bottom };
    case 'left':
      return { left, right: left + horizontalDepth, top, bottom };
    case 'bottom':
      return { left, right, top: bottom - verticalDepth, bottom };
    case 'top':
      return { left, right, top, bottom: top + verticalDepth };
    default:
      return undefined;
  }
}

function areasFrom(origin: Point, { back, forward }: Neighbors, level: HTMLElement) {
  const parent = back && returnTarget(back, level);
  return {
    back: parent && corridor(origin, parent),
    forward: forward && corridor(origin, forward.getBoundingClientRect()),
  };
}

/** The pointer determines hover intent; the underlying DOM still receives all native events. */
export function createSafeTriangle(menu: object, trigger: Ref<HTMLElement>, preview?: Preview) {
  const cancel = () => {
    const active = triangles.get(menu);
    if (active && active.owner === trigger.value) active.clear();
    else preview?.(trigger.value);
  };

  const leave = (
    level: HTMLElement,
    neighbors: Neighbors,
    origin: Point,
    event: MouseEvent,
    onClose: (e: MouseEvent) => void,
  ) => {
    const owner = trigger.value;
    if (!owner || !origin || !level || !event.relatedTarget) return false;
    const current = triangles.get(menu);
    if (current?.level === level && current.contains(event)) return true;
    // Keep both corridors anchored to the last point inside the source.
    const areas = areasFrom(origin, neighbors, level);
    const contains = (point: Point) => !!(areas.back?.contains(point) || areas.forward?.contains(point));
    if (!contains(event)) return false;

    current?.close(event);
    const doc = owner.ownerDocument;
    const view = doc.defaultView;
    const fromTrigger = getMenuLevel(owner) === level;
    const parentLevel = getMenuLevel(neighbors.back?.closest('li'));
    let lastPoint = event;
    let deferred: { item: HTMLElement; enter: EnterItem } | undefined;
    let restTimer: ReturnType<typeof setTimeout>;
    const triangle: SafeTriangle = {
      owner,
      level,
      contains,
      clear() {
        clearTimeout(restTimer);
        triangles.delete(menu);
        preview?.(owner);
        doc.removeEventListener('mousemove', handlePointer, true);
        doc.removeEventListener('pointerdown', handlePointer, true);
        doc.removeEventListener('mouseleave', invalidate);
        view?.removeEventListener('scroll', invalidate, true);
        view?.removeEventListener('resize', invalidate);
        view?.removeEventListener('blur', invalidate);
      },
      close(event) {
        triangle.clear();
        onClose(event);
      },
      defer(item, event, enter) {
        if (item === owner || item.contains(neighbors.back) || !contains(event)) return false;
        const itemLevel = getMenuLevel(item);
        if (itemLevel !== level && itemLevel !== parentLevel) return false;
        deferred = { item, enter };
        trackSiblingHover(event);
        return true;
      },
    };

    function resumeHover(event: MouseEvent) {
      triangle.close(event);
      if (deferred?.item.isConnected && deferred.item.contains(event.target as Node)) deferred.enter(event);
    }

    function trackSiblingHover(event: MouseEvent) {
      clearTimeout(restTimer);
      // A pause over a competing item selects it. A pause in the gap keeps the path open.
      if (deferred?.item.contains(event.target as Node)) {
        restTimer = setTimeout(() => resumeHover(event), SIBLING_HOVER_REST_MS);
      }
    }

    function handlePointer(event: MouseEvent) {
      const node = event.target as Node;
      const reachedParent = neighbors.back?.contains(node);
      if (reachedParent && fromTrigger) {
        triangle.close(event);
      } else if (reachedParent || neighbors.forward?.contains(node) || (fromTrigger && owner.contains(node))) {
        triangle.clear();
      } else if (event.type === 'pointerdown' || !contains(event)) {
        resumeHover(event);
      } else {
        lastPoint = event;
        trackSiblingHover(event);
      }
    }

    function invalidate() {
      triangle.close(lastPoint);
    }

    preview?.(owner, areas);
    triangles.set(menu, triangle);
    doc.addEventListener('mousemove', handlePointer, { capture: true, passive: true });
    doc.addEventListener('pointerdown', handlePointer, true);
    doc.addEventListener('mouseleave', invalidate);
    view?.addEventListener('scroll', invalidate, true);
    view?.addEventListener('resize', invalidate);
    view?.addEventListener('blur', invalidate);
    return true;
  };

  return {
    leave,
    cancel,
    preview(level: HTMLElement, neighbors: Neighbors, point: Point) {
      if (point && !triangles.has(menu)) preview?.(trigger.value, areasFrom(point, neighbors, level));
    },
    isActive: () => triangles.has(menu),
    protectsChild(panel: HTMLElement, event: MouseEvent) {
      const active = triangles.get(menu);
      return !!(active && panel?.contains(active.owner) && active.contains(event));
    },
    defer(event: MouseEvent, enter: EnterItem) {
      const item = trigger.value;
      return !!item && (triangles.get(menu)?.defer(item, event, enter) ?? false);
    },
  };
}
