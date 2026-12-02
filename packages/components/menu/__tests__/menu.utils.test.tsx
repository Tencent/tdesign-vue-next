import { ref } from 'vue';
import { describe, expect, it } from 'vitest';

import { VMenu } from '../utils';
import { createSafeTriangle } from '../utils/safe-triangle';

const createMenu = (isMutex = false, expandValues: Array<string | number> = []) =>
  new VMenu({ isMutex: ref(isMutex), expandValues });

describe('Menu utils', () => {
  describe('popup hover path', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    function leaveTrigger({
      backTop = 50,
      backHeight = 100,
      exitX = 130,
      exitY = 100,
      doc = document.implementation.createHTMLDocument(),
    } = {}) {
      const level = doc.body.appendChild(doc.createElement('ul'));
      level.setAttribute('data-popper-placement', 'right-start');
      const owner = level.appendChild(doc.createElement('li'));
      const targetAt = (left: number, top: number, width = 40, height = 100) => {
        const target = doc.body.appendChild(doc.createElement('div'));
        vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({
          left,
          right: left + width,
          top,
          bottom: top + height,
          width,
          height,
        } as DOMRect);
        return target;
      };
      const back = targetAt(-200, backTop, 240, backHeight);
      const forward = targetAt(200, 50);
      const close = vi.fn();
      const leave = new MouseEvent('mouseleave', { clientX: exitX, clientY: exitY, relatedTarget: level });
      const menu = {};
      const path = createSafeTriangle(menu, ref(owner));
      expect(path.protectOnLeave(level, { back, forward }, { clientX: 100, clientY: 100 }, leave, close)).toBe(true);
      const move = (x: number, y: number, target: Element = level) =>
        target.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, bubbles: true }));
      const hoverSibling = () => {
        const item = level.appendChild(doc.createElement('li'));
        const sibling = createSafeTriangle(menu, ref(item));
        const enter = vi.fn();
        item.addEventListener('mouseenter', (event) => sibling.defer(event, enter));
        item.dispatchEvent(new MouseEvent('mouseenter', { clientX: exitX, clientY: exitY }));
        return { item, enter };
      };
      return { back, forward, close, move, hoverSibling };
    }

    it('keeps the path open while resting in the gap on the way back to the parent', () => {
      const { back, close, move, hoverSibling } = leaveTrigger();
      const { item, enter } = hoverSibling();
      move(160, 100, item);
      move(80, 100);
      vi.advanceTimersByTime(700);
      expect(close).not.toHaveBeenCalled();
      expect(enter).not.toHaveBeenCalled();
      move(25, 100, back);
      expect(close).toHaveBeenCalledOnce();
    });

    it('cancels the pending sibling hover on arrival in the child panel', () => {
      const { forward, close, move, hoverSibling } = leaveTrigger();
      const { enter } = hoverSibling();
      vi.advanceTimersByTime(299);
      move(210, 100, forward);
      vi.advanceTimersByTime(300);
      expect(enter).not.toHaveBeenCalled();
      expect(close).not.toHaveBeenCalled();
    });

    it.each(['scroll', 'resize', 'blur'])('discards the pending sibling hover after %s', (eventType) => {
      const frame = document.body.appendChild(document.createElement('iframe'));
      try {
        const doc = frame.contentDocument;
        const { close, hoverSibling } = leaveTrigger({ doc });
        const { item, enter } = hoverSibling();
        vi.advanceTimersByTime(299);
        // Scrolling a nested element does not bubble. The path must still see it.
        const target = eventType === 'scroll' ? item : frame.contentWindow;
        target.dispatchEvent(new Event(eventType));
        expect(close).toHaveBeenCalledOnce();
        vi.advanceTimersByTime(300);
        target.dispatchEvent(new Event(eventType));
        expect(enter).not.toHaveBeenCalled();
        expect(close).toHaveBeenCalledOnce();
      } finally {
        frame.remove();
      }
    });

    it('releases when one-pixel steps cross the original boundary', () => {
      const { close, move } = leaveTrigger();
      // At x=130 the lower edge is y=115, with a one-pixel tolerance.
      for (let y = 101; y <= 116; y++) move(130, y);
      expect(close).not.toHaveBeenCalled();
      move(130, 117);
      expect(close).toHaveBeenCalledOnce();
    });

    it('protects a diagonal return through the side of an offset parent item', () => {
      const { back, close, move } = leaveTrigger({ backTop: 250, exitX: 99, exitY: 104 });
      move(69, 220);
      move(42, 325);
      expect(close).not.toHaveBeenCalled();
      move(38, 340, back);
      expect(close).toHaveBeenCalledOnce();
    });

    it('protects the near two thirds of a wide parent item on a diagonal return', () => {
      const { close, move } = leaveTrigger({ backTop: 250, backHeight: 28, exitX: 99, exitY: 104 });
      // Halfway to the top edge, the left limit is x=-10 (plus the one-pixel tolerance).
      move(-10, 175);
      expect(close).not.toHaveBeenCalled();
      move(-12, 175);
      expect(close).toHaveBeenCalledOnce();
    });

    it('keeps the return path across other leaves and releases it on re-entry into the source leaf', () => {
      const doc = document.implementation.createHTMLDocument();
      const trigger = doc.body.appendChild(doc.createElement('li'));
      const panel = doc.body.appendChild(doc.createElement('ul'));
      panel.setAttribute('data-popper-placement', 'right-start');
      const source = panel.appendChild(doc.createElement('li'));
      const sibling = panel.appendChild(doc.createElement('li'));
      vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        right: 90,
        top: 80,
        bottom: 120,
        width: 90,
        height: 40,
      } as DOMRect);
      const path = createSafeTriangle({}, ref(trigger));
      const close = vi.fn();
      const leave = new MouseEvent('mouseout', { clientX: 140, clientY: 100, relatedTarget: sibling });
      expect(path.protectOnLeave(panel, { back: trigger }, { clientX: 150, clientY: 100 }, leave, close, source)).toBe(
        true,
      );
      const move = (clientX: number) => new MouseEvent('mousemove', { clientX, clientY: 100, bubbles: true });
      sibling.dispatchEvent(move(138));
      expect(path.isActive()).toBe(true);
      source.dispatchEvent(move(145));
      expect(path.isActive()).toBe(false);
      expect(close).not.toHaveBeenCalled();
    });

    it.each([
      { path: 'return', exitX: 90, nextX: 85 },
      { path: 'forward', exitX: 130, nextX: 135 },
    ])('resumes a sibling hover when the pointer rests on the $path path', ({ exitX, nextX }) => {
      const { close, move, hoverSibling } = leaveTrigger({ exitX });
      const { item, enter } = hoverSibling();
      vi.advanceTimersByTime(200);
      move(nextX, 100, item);
      vi.advanceTimersByTime(299);
      expect(enter).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(enter).toHaveBeenCalledOnce();
      expect(close).toHaveBeenCalledOnce();
    });
  });

  describe('VMenu', () => {
    it('adds top-level nodes in insertion order', () => {
      const menu = createMenu();

      menu.add({ value: 'alpha', parent: undefined });
      menu.add({ value: 2, parent: null });

      expect(menu.data.children.map((item) => item.value)).toEqual(['alpha', 2]);
      expect(menu.data.children[0].parent).toBe(menu.data);
      expect(menu.cache.size).toBe(0);
    });

    it('caches a child added before any parent and adopts it later', () => {
      const menu = createMenu();

      menu.add({ value: 'child', parent: 'parent' });

      expect(menu.data.children).toHaveLength(0);
      expect([...menu.cache].map((item) => item.value)).toEqual(['child']);

      menu.add({ value: 'parent', parent: undefined });

      expect(menu.cache.size).toBe(0);
      expect(menu.data.children[0].children.map((item) => item.value)).toEqual(['child']);
    });

    it('caches a child whose parent cannot be found in a non-empty tree', () => {
      const menu = createMenu();
      menu.add({ value: 'root', parent: undefined });

      menu.add({ value: 'orphan', parent: 'missing' });

      expect([...menu.cache].map((item) => item.value)).toEqual(['orphan']);
    });

    it('adds a child to an existing parent', () => {
      const menu = createMenu();
      menu.add({ value: 'parent', parent: undefined });

      menu.add({ value: 'child', parent: 'parent', content: 'Child content' });

      expect(menu.getChild('parent')).toEqual([
        expect.objectContaining({ value: 'child', content: 'Child content', parent: 'parent' }),
      ]);
    });

    it('caches a duplicate child rather than inserting it twice', () => {
      const menu = createMenu();
      menu.add({ value: 'parent', parent: undefined });
      menu.add({ value: 'child', parent: 'parent' });

      menu.add({ value: 'child', parent: 'parent' });

      expect(menu.getChild('parent')).toHaveLength(1);
      expect([...menu.cache].map((item) => item.value)).toEqual(['child']);
    });

    it('selects the full path to a nested value', () => {
      const menu = createMenu();
      menu.add({ value: 'top', parent: undefined });
      menu.add({ value: 'middle', parent: 'top' });
      menu.add({ value: 'leaf', parent: 'middle' });

      expect(menu.select('leaf')).toEqual(['top', 'middle', 'leaf']);
      expect(menu.select('middle')).toEqual(['top', 'middle']);
    });

    it('returns the requested value when it is not registered', () => {
      const menu = createMenu();

      expect(menu.select('missing')).toEqual(['missing']);
    });

    it('selects safely when the tree is absent', () => {
      const menu = createMenu();
      menu.data = null;

      expect(menu.select('missing')).toEqual(['missing']);
    });

    it('expands and collapses values without mutex mode', () => {
      const menu = createMenu(false, ['initial']);

      expect(menu.expand('next')).toEqual(['initial', 'next']);
      expect(menu.expand('initial')).toEqual(['next']);
    });

    it('collapses expanded sibling submenus in mutex mode', () => {
      const menu = createMenu(true);
      menu.add({ value: 'first', parent: undefined });
      menu.add({ value: 'first-child', parent: 'first' });
      menu.add({ value: 'second', parent: undefined });
      menu.add({ value: 'second-child', parent: 'second' });

      expect(menu.expand('first')).toEqual(['first']);
      expect(menu.expand('second')).toEqual(['second']);
    });

    it('keeps expanded values from other levels in mutex mode', () => {
      const menu = createMenu(true, ['top-sibling']);
      menu.add({ value: 'top', parent: undefined });
      menu.add({ value: 'nested-first', parent: 'top' });
      menu.add({ value: 'nested-first-child', parent: 'nested-first' });
      menu.add({ value: 'nested-second', parent: 'top' });
      menu.add({ value: 'nested-second-child', parent: 'nested-second' });

      menu.expand('nested-first');

      expect(menu.expand('nested-second')).toEqual(['top-sibling', 'nested-second']);
    });

    it('does not remove expanded leaf siblings in mutex mode', () => {
      const menu = createMenu(true, ['leaf-one']);
      menu.add({ value: 'parent', parent: undefined });
      menu.add({ value: 'leaf-one', parent: 'parent' });
      menu.add({ value: 'leaf-two', parent: 'parent' });

      expect(menu.expand('leaf-two')).toEqual(['leaf-one', 'leaf-two']);
    });

    it('expands safely in mutex mode when the tree is absent', () => {
      const menu = createMenu(true);
      menu.data = null;

      expect(menu.expand('missing')).toEqual(['missing']);
    });

    it('returns children for a registered node and an empty array otherwise', () => {
      const menu = createMenu();
      menu.add({ value: 'parent', parent: undefined });
      menu.add({ value: 'child', parent: 'parent' });

      expect(menu.getChild('parent').map((item) => item.value)).toEqual(['child']);
      expect(menu.getChild('missing')).toEqual([]);
    });

    it('removes top-level and deeply nested nodes', () => {
      const menu = createMenu();
      menu.add({ value: 'top', parent: undefined });
      menu.add({ value: 'middle', parent: 'top' });
      menu.add({ value: 'leaf', parent: 'middle' });
      menu.add({ value: 'other', parent: undefined });

      menu.remove('leaf');
      expect(menu.getChild('middle')).toEqual([]);

      menu.remove('top');
      expect(menu.data.children.map((item) => item.value)).toEqual(['other']);
    });

    it('removes cached nodes and tolerates missing values', () => {
      const menu = createMenu();
      menu.add({ value: 'orphan', parent: 'missing' });

      menu.remove('orphan');
      menu.remove('still-missing');

      expect(menu.cache.size).toBe(0);
      expect(menu.data.children).toEqual([]);
    });

    it('tolerates an empty tree during removal', () => {
      const menu = createMenu();
      menu.data = null;

      expect(() => menu.remove('missing')).not.toThrow();
    });
  });
});
