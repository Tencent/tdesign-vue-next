import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick, ref } from 'vue';
import { Tooltip, TooltipProvider, TTooltip } from '..';
import TooltipRoot from '../tooltip-root.vue';

const mountedWrappers: ReturnType<typeof mount>[] = [];

const mountWithProvider = (template: string, setup?: () => Record<string, unknown>) => {
  const wrapper = mount(
    defineComponent({
      components: { Tooltip, TooltipProvider },
      setup,
      template: `<TooltipProvider>${template}</TooltipProvider>`,
    }),
    { global: { stubs: { teleport: true } } },
  );
  mountedWrappers.push(wrapper);
  return wrapper;
};

// no teleport stub: content renders into document.body for real-DOM assertions
const mountRealPortal = (template: string, setup?: () => Record<string, unknown>) => {
  const wrapper = mount(
    defineComponent({
      components: { Tooltip, TooltipProvider },
      setup,
      template: `<TooltipProvider>${template}</TooltipProvider>`,
    }),
  );
  mountedWrappers.push(wrapper);
  return wrapper;
};

// unmount first so teleported content is removed with its anchor intact;
// wiping document.body directly would leave live instances with dangling refs
afterEach(() => {
  while (mountedWrappers.length) {
    mountedWrappers.pop()?.unmount();
  }
});

// emits are recorded on the Tooltip instance, not the anonymous root wrapper
const tooltipEmitted = (wrapper: ReturnType<typeof mount>, event: string) =>
  wrapper.findComponent(Tooltip).emitted(event);

describe('exports', () => {
  it('exposes Tooltip components and the TTooltip parts namespace', () => {
    expect(TTooltip.Root).toBe(TooltipRoot);
    expect(TTooltip.Trigger).toBeTruthy();
    expect(TTooltip.Content).toBeTruthy();
    expect(TTooltip.Arrow).toBeTruthy();
    expect(TTooltip.Provider).toBeTruthy();
  });
});

describe('Tooltip rendering', () => {
  it('renders trigger element with hover trigger (default)', () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Tooltip text">
  <button>Hover me</button>
</Tooltip>`);

    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    expect(trigger.exists()).toBe(true);
    expect(wrapper.text()).toContain('Hover me');
  });

  it('renders content into the portal when opened via defaultOpen', async () => {
    const wrapper = mountRealPortal(`
<Tooltip content="Visible tooltip" :defaultOpen="true">
  <button>Trigger</button>
</Tooltip>`);

    await nextTick();
    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    expect(trigger.attributes('data-state')).toBe('instant-open');
    await vi.waitFor(() => {
      expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeTruthy();
    });
    expect(document.body.textContent).toContain('Visible tooltip');
  });

  it('starts closed when defaultOpen is absent', () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Closed tooltip">
  <button>Closed trigger</button>
</Tooltip>`);

    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    expect(trigger.attributes('data-state')).toBe('closed');
  });

  it('renders the content prop as text', async () => {
    mountRealPortal(`
<Tooltip content="Prop content" :defaultOpen="true">
  <button>Content prop</button>
</Tooltip>`);

    await vi.waitFor(() => {
      expect(document.body.textContent).toContain('Prop content');
    });
  });
});

describe('Tooltip triggers', () => {
  it('opens on click and closes on second click with trigger=click', async () => {
    const wrapper = mountRealPortal(`
<Tooltip content="Click tooltip" trigger="click">
  <button>Click me</button>
</Tooltip>`);

    const button = wrapper.find('button');
    await button.trigger('click');
    await nextTick();
    await vi.waitFor(() => {
      expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeTruthy();
    });

    await button.trigger('click');
    await nextTick();
    expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeNull();
  });

  it('emits update:open on focus trigger focus/blur', async () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Focus tooltip" trigger="focus">
  <button>Focus me</button>
</Tooltip>`);

    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    await trigger.trigger('focusin');
    await nextTick();
    expect(tooltipEmitted(wrapper, 'update:open')?.[0]).toEqual([true]);

    await trigger.trigger('focusout');
    await nextTick();
    expect(tooltipEmitted(wrapper, 'update:open')?.[1]).toEqual([false]);
  });

  it('emits update:open on contextmenu trigger', async () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Context tooltip" trigger="context-menu">
  <button>Right click</button>
</Tooltip>`);

    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    await trigger.trigger('contextmenu');
    await nextTick();
    expect(tooltipEmitted(wrapper, 'update:open')?.[0]).toEqual([true]);
  });

  it('does not open on click when trigger is hover (default)', async () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Hover only">
  <button>Hover only btn</button>
</Tooltip>`);

    await wrapper.find('button').trigger('click');
    await nextTick();
    expect(tooltipEmitted(wrapper, 'update:open')).toBeUndefined();
  });

  it('does not open when disabled', async () => {
    const wrapper = mountWithProvider(`
<Tooltip content="Disabled tooltip" disabled>
  <button>Disabled trigger</button>
</Tooltip>`);

    const trigger = wrapper.find('[data-slot="tooltip-trigger"]');
    await trigger.trigger('pointerenter');
    await nextTick();
    // `disabled` flows into the reka root, which blocks the tooltip from
    // actually opening even though the trigger layer emits update:open
    expect(trigger.attributes('data-state')).toBe('closed');
  });
});

describe('Tooltip controlled open', () => {
  it('follows the controlled open prop both ways', async () => {
    const open = ref(false);
    const wrapper = mountRealPortal(
      `
<Tooltip content="Controlled" v-model:open="open">
  <button>Controlled trigger</button>
</Tooltip>`,
      () => ({ open }),
    );

    await nextTick();
    expect(wrapper.find('[data-slot="tooltip-trigger"]').attributes('data-state')).toBe('closed');

    open.value = true;
    await nextTick();
    expect(wrapper.find('[data-slot="tooltip-trigger"]').attributes('data-state')).toBe('instant-open');
    await vi.waitFor(() => {
      expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeTruthy();
    });

    open.value = false;
    await nextTick();
    expect(wrapper.find('[data-slot="tooltip-trigger"]').attributes('data-state')).toBe('closed');
  });

  it('emits update:open with the requested value when toggled from the trigger', async () => {
    const wrapper = mountWithProvider(
      `
<Tooltip content="Emitting tooltip" trigger="click" @update:open="onOpenChange">
  <button>Emit trigger</button>
</Tooltip>`,
      () => ({ onOpenChange: vi.fn() }),
    );

    await wrapper.find('button').trigger('click');
    await nextTick();
    expect(tooltipEmitted(wrapper, 'update:open')?.[0]).toEqual([true]);
  });

  it('auto-closes after duration milliseconds', async () => {
    vi.useFakeTimers();
    try {
      const wrapper = mountRealPortal(`
<Tooltip content="Timed tooltip" trigger="click" :duration="3000">
  <button>Timed trigger</button>
</Tooltip>`);

      await wrapper.find('button').trigger('click');
      // flush the microtasks the open path schedules
      await vi.advanceTimersByTimeAsync(0);
      expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeTruthy();

      await vi.advanceTimersByTimeAsync(3000);
      expect(tooltipEmitted(wrapper, 'update:open')?.at(-1)).toEqual([false]);
      expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('closes the earlier controlled tooltip when two open in the same tick', async () => {
    const aOpen = ref(false);
    const bOpen = ref(false);
    mountRealPortal(
      `
<Tooltip content="Tooltip A" v-model:open="aOpen" :destroyOnClose="false">
  <button>Tooltip A trigger</button>
</Tooltip>
<Tooltip content="Tooltip B" v-model:open="bOpen" :destroyOnClose="false">
  <button>Tooltip B trigger</button>
</Tooltip>`,
      () => ({ aOpen, bOpen }),
    );

    const findContent = (text: string) =>
      Array.from(document.body.querySelectorAll('[data-slot="tooltip-content"]')).find((el) =>
        el.textContent?.includes(text),
      ) as HTMLElement | undefined;

    aOpen.value = true;
    await nextTick();
    await nextTick();
    aOpen.value = false;
    await nextTick();
    await nextTick();

    bOpen.value = true;
    await nextTick();
    await nextTick();
    bOpen.value = false;
    await nextTick();
    await nextTick();

    expect(findContent('Tooltip A')).toBeTruthy();
    expect(findContent('Tooltip B')).toBeTruthy();
    expect(findContent('Tooltip A')?.hasAttribute('hidden')).toBe(true);
    expect(findContent('Tooltip B')?.hasAttribute('hidden')).toBe(true);

    aOpen.value = true;
    bOpen.value = true;
    await nextTick();
    await nextTick();
    await nextTick();

    // reka-ui 2.13.1 scopes `tooltip.open` to the opening root, so B's
    // broadcast closes A (sibling close) while B itself stays open.
    expect(findContent('Tooltip A')?.hasAttribute('hidden')).toBe(true);
    expect(findContent('Tooltip B')?.hasAttribute('hidden')).toBe(false);
  });
});

describe('Tooltip placement / theme / arrow', () => {
  it('maps legacy placement bottom-left onto side=bottom align=start', async () => {
    mountRealPortal(`
<Tooltip content="Placed" placement="bottom-left" :defaultOpen="true">
  <button>Placed trigger</button>
</Tooltip>`);

    await vi.waitFor(() => {
      const content = document.body.querySelector('[data-slot="tooltip-content"]');
      expect(content).toBeTruthy();
      expect(content?.getAttribute('data-side')).toBe('bottom');
      expect(content?.getAttribute('data-align')).toBe('start');
    });
  });

  it('defaults placement to top/center', async () => {
    mountRealPortal(`
<Tooltip content="Default placed" :defaultOpen="true">
  <button>Default placed trigger</button>
</Tooltip>`);

    await vi.waitFor(() => {
      const content = document.body.querySelector('[data-slot="tooltip-content"]');
      expect(content).toBeTruthy();
      expect(content?.getAttribute('data-side')).toBe('top');
      expect(content?.getAttribute('data-align')).toBe('center');
    });
  });

  it('applies theme classes to content and arrow', async () => {
    mountRealPortal(`
<Tooltip content="Themed" theme="primary" :defaultOpen="true">
  <button>Themed trigger</button>
</Tooltip>`);

    await vi.waitFor(() => {
      const content = document.body.querySelector('[data-slot="tooltip-content"]');
      expect(content?.className).toContain('bg-brand-light');
      const arrow = content?.querySelector('[data-slot="tooltip-arrow"]');
      expect(arrow?.tagName.toLowerCase()).toBe('svg');
      expect(arrow?.getAttribute('class')).toContain('fill-brand-light');
    });
  });

  it('renders the arrow by default and omits it with showArrow=false', async () => {
    mountRealPortal(`
<Tooltip content="No arrow" :show-arrow="false" :defaultOpen="true">
  <button>No arrow trigger</button>
</Tooltip>`);

    await vi.waitFor(() => {
      const content = document.body.querySelector('[data-slot="tooltip-content"]');
      expect(content).toBeTruthy();
      expect(content?.querySelector('[data-slot="tooltip-arrow"]')).toBeNull();
    });
  });

  it('treats the default slot as the trigger, not the floating content', async () => {
    const wrapper = mountRealPortal(`
<Tooltip content="From content prop" :defaultOpen="true">
  <button>Slot trigger</button>
</Tooltip>`);

    expect(wrapper.text()).toContain('Slot trigger');
    await vi.waitFor(() => {
      expect(document.body.textContent).toContain('From content prop');
    });
  });
});

describe('Tooltip destroyOnClose', () => {
  it('unmounts content after close by default', async () => {
    const wrapper = mountRealPortal(`
<Tooltip content="Destroy on close" trigger="click">
  <button>Destroy trigger</button>
</Tooltip>`);

    const button = wrapper.find('button');
    await button.trigger('click');
    await nextTick();
    expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeTruthy();

    await button.trigger('click');
    await nextTick();
    expect(document.body.querySelector('[data-slot="tooltip-content"]')).toBeNull();
  });

  it('keeps content mounted and hidden when destroyOnClose is false', async () => {
    const wrapper = mountRealPortal(`
<Tooltip content="Keep mounted" trigger="click" :destroyOnClose="false">
  <button>Keep trigger</button>
</Tooltip>`);

    const button = wrapper.find('button');
    await button.trigger('click');
    await nextTick();
    const content = await vi.waitFor(() => {
      const el = document.body.querySelector('[data-slot="tooltip-content"]');
      expect(el).toBeTruthy();
      return el as HTMLElement;
    });

    await button.trigger('click');
    await nextTick();
    const kept = document.body.querySelector('[data-slot="tooltip-content"]');
    expect(kept).toBe(content);
    expect(kept?.hasAttribute('hidden')).toBe(true);

    await button.trigger('click');
    await nextTick();
    expect(kept?.hasAttribute('hidden')).toBe(false);
  });
});
