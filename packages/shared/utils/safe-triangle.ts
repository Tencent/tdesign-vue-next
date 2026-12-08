import type { Ref } from 'vue';

type Point = Pick<MouseEvent, 'clientX' | 'clientY'>;
type EnterItem = (event: MouseEvent) => void;
const SIBLING_HOVER_REST_MS = 300;

interface SafeTriangle {
  owner: HTMLElement;
  level: HTMLElement;
  contains: (point: Point) => boolean;
  releaseProtection: (event?: MouseEvent) => void;
  // Release protection and let the submenu decide whether and when to close.
  close: (event: MouseEvent) => void;
  defer: (item: HTMLElement, event: MouseEvent, enter: EnterItem) => boolean;
}

const triangles = new WeakMap<object, SafeTriangle>();
type Neighbors = { back?: HTMLElement; forward?: HTMLElement };

// Groups may wrap sibling items without introducing another popup level.
export function getHoverLevel(item?: HTMLElement) {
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
  return (point: Point) => {
    const vertex: Vertex = [point.clientX, point.clientY];
    return triangles.some((contains) => contains(vertex));
  };
}

function returnTarget(item: HTMLElement, side: string): Bounds | undefined {
  const { left, right, top, bottom, width, height } = item.getBoundingClientRect();
  // Aim at the near half of the parent, allowing at least one item thickness.
  const horizontalDepth = Math.min(width, Math.max(height, width / 2));
  const verticalDepth = Math.min(height, Math.max(width, height / 2));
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

/** The pointer determines hover intent; the underlying DOM still receives all native events. */
interface SafeTriangleOptions {
  getLevel?: (item?: HTMLElement) => HTMLElement;
  getPlacement?: (level: HTMLElement) => string;
  getBounds?: (element: HTMLElement) => Bounds;
  onProtectionChange?: (active: boolean, event?: MouseEvent) => void;
}

export function createSafeTriangle(
  scope: object,
  trigger: Ref<HTMLElement>,
  {
    getLevel = getHoverLevel,
    onProtectionChange,
    getBounds = (element) => element.getBoundingClientRect(),
    getPlacement = (level) =>
      level.closest('[data-popper-placement]')?.getAttribute('data-popper-placement')?.split('-')[0],
  }: SafeTriangleOptions = {},
) {
  const cancel = (event?: MouseEvent) => {
    const active = triangles.get(scope);
    if (active && active.owner === trigger.value) active.releaseProtection(event);
  };

  const protectOnLeave = (
    level: HTMLElement,
    neighbors: Neighbors,
    origin: Point,
    event: MouseEvent,
    onClose: (e: MouseEvent) => void,
    sourceLeaf?: HTMLElement,
  ) => {
    const owner = trigger.value;
    if (!owner || !origin || !level || !event.relatedTarget) return false;
    const current = triangles.get(scope);
    if (current?.level === level && current.contains(event)) return true;
    // Keep both corridors anchored to the last point inside the source.
    const parent = neighbors.back && returnTarget(neighbors.back, getPlacement(level));
    const back = parent && corridor(origin, parent);
    const forward = neighbors.forward && corridor(origin, getBounds(neighbors.forward));
    const contains = (point: Point) => !!(back?.(point) || forward?.(point));
    if (!contains(event)) return false;

    current?.close(event);
    const doc = owner.ownerDocument;
    const view = doc.defaultView;
    const fromTrigger = getLevel(owner) === level;
    // A leaf can start a return path while the pointer is still inside its panel.
    const source = sourceLeaf ?? (fromTrigger ? owner : level);
    const parentLevel = getLevel(neighbors.back?.closest('li'));
    let lastPoint = event;
    let deferred: { item: HTMLElement; enter: EnterItem } | undefined;
    let restTimer: ReturnType<typeof setTimeout>;
    const triangle: SafeTriangle = {
      owner,
      level,
      contains,
      releaseProtection(event) {
        clearTimeout(restTimer);
        triangles.delete(scope);
        doc.removeEventListener('mousemove', handlePointer, true);
        doc.removeEventListener('pointerdown', handlePointer, true);
        doc.removeEventListener('mouseleave', invalidate);
        view?.removeEventListener('scroll', invalidate, true);
        view?.removeEventListener('resize', invalidate);
        view?.removeEventListener('blur', invalidate);
        onProtectionChange?.(false, event);
      },
      close(event) {
        triangle.releaseProtection(event);
        onClose(event);
      },
      defer(item, event, enter) {
        if (item === owner || item.contains(neighbors.back) || !contains(event)) return false;
        const itemLevel = getLevel(item);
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
      // Each move over the pending sibling restarts its 300 ms wait. In the gap, the path stays open.
      if (deferred?.item.contains(event.target as Node)) {
        restTimer = setTimeout(() => resumeHover(event), SIBLING_HOVER_REST_MS);
      }
    }

    function handlePointer(event: MouseEvent) {
      const node = event.target as Node;
      const reachedParent = neighbors.back?.contains(node);
      if (reachedParent && fromTrigger) {
        triangle.close(event);
      } else if (reachedParent || neighbors.forward?.contains(node) || source.contains(node)) {
        triangle.releaseProtection(event);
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

    triangles.set(scope, triangle);
    onProtectionChange?.(true, event);
    doc.addEventListener('mousemove', handlePointer, { capture: true, passive: true });
    doc.addEventListener('pointerdown', handlePointer, true);
    doc.addEventListener('mouseleave', invalidate);
    view?.addEventListener('scroll', invalidate, true);
    view?.addEventListener('resize', invalidate);
    view?.addEventListener('blur', invalidate);
    return true;
  };

  return {
    protectOnLeave,
    cancel,
    isActive: () => triangles.has(scope),
    protectsChild(panel: HTMLElement, event: MouseEvent) {
      const active = triangles.get(scope);
      return !!(active && panel?.contains(active.owner) && active.contains(event));
    },
    defer(event: MouseEvent, enter: EnterItem) {
      const item = trigger.value;
      return !!item && (triangles.get(scope)?.defer(item, event, enter) ?? false);
    },
  };
}
