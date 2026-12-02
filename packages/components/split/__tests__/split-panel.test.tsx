import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { Split, SplitPanel } from '@tdesign/components/split';

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(600);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const getPanelSizes = (wrapper: ReturnType<typeof mount>) =>
  wrapper
    .findAll('.t-split__panel')
    .map((panel) => Number.parseFloat(panel.attributes('style').match(/0(?:px)? 0(?:px)? ([\d.]+)px/)?.[1] || '0'));

describe('SplitPanel', () => {
  describe('props', () => {
    it(':defaultSize[string/number]', async () => {
      const wrapper = mount(
        <Split>
          <SplitPanel defaultSize={100}>First</SplitPanel>
          <SplitPanel defaultSize="50%">Second</SplitPanel>
          <SplitPanel>Third</SplitPanel>
        </Split>,
      );
      await nextTick();
      const styles = wrapper.findAll('.t-split__panel').map((panel) => panel.attributes('style'));

      expect(styles[0]).toContain('100px');
      expect(styles[1]).toContain('300px');
      expect(styles[2]).toContain('200px');
    });

    it('works with kebab-case attributes in templates', async () => {
      const wrapper = mount({
        components: { TSplit: Split, TSplitPanel: SplitPanel },
        template: `
          <t-split>
            <t-split-panel default-size="20%">First</t-split-panel>
            <t-split-panel>Second</t-split-panel>
            <t-split-panel>Third</t-split-panel>
          </t-split>
        `,
      });
      await nextTick();
      const styles = wrapper.findAll('.t-split__panel').map((panel) => panel.attributes('style'));
      const getSize = (index: number) => Number.parseFloat(styles[index].match(/([\d.]+)px/)?.[1] || '0');

      expect(getSize(0)).toBeCloseTo(120, 3);
      expect(getSize(1)).toBeCloseTo(240, 3);
      expect(getSize(2)).toBeCloseTo(240, 3);
    });

    it(':min[string/number] + :max[string/number]', async () => {
      const wrapper = mount(
        <Split>
          <SplitPanel min="40%" max={300}>
            First
          </SplitPanel>
          <SplitPanel>Second</SplitPanel>
        </Split>,
      );
      await nextTick();
      const separator = wrapper.get('.t-split__bar-inner');

      await separator.trigger('mousedown', { clientX: 300 });
      document.dispatchEvent(new MouseEvent('mousemove', { clientX: 100 }));
      document.dispatchEvent(new MouseEvent('mouseup'));
      await nextTick();
      expect(wrapper.findAll('.t-split__panel')[0].attributes('style')).toContain('240');

      await separator.trigger('mousedown', { clientX: 240 });
      document.dispatchEvent(new MouseEvent('mousemove', { clientX: 400 }));
      document.dispatchEvent(new MouseEvent('mouseup'));
      await nextTick();
      expect(wrapper.findAll('.t-split__panel')[0].attributes('style')).toContain('300px');
    });

    it(':defaultSize[number] keeps every specified size and shares the rest', async () => {
      const wrapper = mount(
        <Split>
          <SplitPanel defaultSize={100}>First</SplitPanel>
          <SplitPanel defaultSize={100}>Second</SplitPanel>
          <SplitPanel defaultSize={100}>Third</SplitPanel>
        </Split>,
      );
      await nextTick();
      const sizes = getPanelSizes(wrapper);

      expect(sizes).toEqual([200, 200, 200]);
    });

    it(':defaultSize[number] shrinks specified sizes proportionally when they overflow', async () => {
      const wrapper = mount(
        <Split>
          <SplitPanel defaultSize={400}>First</SplitPanel>
          <SplitPanel defaultSize={300}>Second</SplitPanel>
        </Split>,
      );
      await nextTick();
      const sizes = getPanelSizes(wrapper);

      expect(sizes[0] + sizes[1]).toBeCloseTo(600, 3);
      expect(sizes[0]).toBeCloseTo(600 * (400 / 700), 3);
      expect(sizes[1]).toBeCloseTo(600 * (300 / 700), 3);
    });

    it(':resizable[boolean]', async () => {
      const onResizeStart = vi.fn();
      const wrapper = mount(
        <Split onResizeStart={onResizeStart}>
          <SplitPanel resizable={false}>First</SplitPanel>
          <SplitPanel>Second</SplitPanel>
        </Split>,
      );
      await nextTick();
      const separator = wrapper.get('.t-split__bar-inner');

      expect(separator.attributes('tabindex')).toBe('-1');
      await separator.trigger('mousedown', { clientX: 300 });
      expect(onResizeStart).not.toHaveBeenCalled();
    });
  });

  describe('slots', () => {
    it('renders the default slot', () => {
      const wrapper = mount(SplitPanel, { slots: { default: () => <span class="panel-content">Content</span> } });

      expect(wrapper.get('.panel-content').text()).toBe('Content');
    });
  });
});
