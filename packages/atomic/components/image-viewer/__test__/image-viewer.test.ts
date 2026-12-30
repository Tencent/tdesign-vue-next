import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { computed, defineComponent, nextTick, ref } from 'vue';
import { ImageViewer, TImageViewer } from '..';
import ImageViewerBody from '../image-viewer-body.vue';
import ImageViewerClose from '../image-viewer-close.vue';
import ImageViewerContent from '../image-viewer-content.vue';
import ImageViewerFooter from '../image-viewer-footer.vue';
import ImageViewerRoot from '../image-viewer-root.vue';
import ImageViewerTrigger from '../image-viewer-trigger.vue';
import { useImageViewerController } from '../../../shared';

const mountedWrappers: ReturnType<typeof mount>[] = [];

const mountTemplate = (
  template: string,
  components: Record<string, unknown> = { ImageViewer },
  setup?: () => Record<string, unknown>,
) => {
  const wrapper = mount(
    defineComponent({
      components,
      setup,
      template,
    }),
    { attachTo: document.body },
  );
  mountedWrappers.push(wrapper);
  return wrapper;
};

afterEach(() => {
  while (mountedWrappers.length) {
    mountedWrappers.pop()?.unmount();
  }
  document.body.innerHTML = '';
});

const overlay = () => document.querySelector('[data-slot="image-viewer-overlay"]');
const content = () => document.querySelector('[data-slot="image-viewer-content"]');
const footerButtons = () =>
  Array.from(document.querySelectorAll<HTMLButtonElement>('[data-slot="image-viewer-footer"] button'));
const navButtons = () =>
  Array.from(document.querySelectorAll<HTMLButtonElement>('[data-slot="image-viewer-body"] button'));
const currentMainImageSrc = () => {
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('[data-slot="image-viewer-body"] img'));
  return imgs[imgs.length - 1]?.getAttribute('src');
};

describe('exports', () => {
  it('exposes ImageViewer parts namespace and component exports', () => {
    expect(TImageViewer.Root).toBe(ImageViewerRoot);
    expect(TImageViewer.Trigger).toBe(ImageViewerTrigger);
    expect(TImageViewer.Content).toBe(ImageViewerContent);
    expect(TImageViewer.Body).toBe(ImageViewerBody);
    expect(TImageViewer.Close).toBe(ImageViewerClose);
    expect(TImageViewer.Footer).toBe(ImageViewerFooter);
  });
});

describe('trigger and controlled visible', () => {
  it('renders a custom trigger slot and opens on click', async () => {
    const wrapper = mountTemplate(
      `<ImageViewer :images="['https://example.com/a.png']">
        <template #trigger="{ open }">
          <button type="button" @click="open()">Open Viewer</button>
        </template>
      </ImageViewer>`,
    );
    await nextTick();

    expect(wrapper.text()).toContain('Open Viewer');
    expect(overlay()).toBeNull();

    await wrapper.find('button').trigger('click');
    await nextTick();

    expect(overlay()).toBeTruthy();
    expect(content()).toBeTruthy();
  });

  it('renders the built-in trigger with default slot content', async () => {
    const wrapper = mountTemplate(
      `<ImageViewer :images="['https://example.com/a.png']">
        <button type="button">Open default</button>
      </ImageViewer>`,
    );
    await nextTick();

    expect(wrapper.text()).toContain('Open default');
    expect(wrapper.find('[data-slot="image-viewer-trigger"]').exists()).toBe(true);
  });

  it('keeps controlled visible false and emits update:visible when trigger is clicked', async () => {
    const onUpdateVisible = vi.fn();
    const wrapper = mountTemplate(
      `<ImageViewer
        :visible="visible"
        :images="['https://example.com/a.png']"
        @update:visible="onUpdateVisible"
      >
        <template #trigger="{ open }">
          <button type="button" @click="open()">Open</button>
        </template>
      </ImageViewer>`,
      { ImageViewer },
      () => ({ visible: ref(false), onUpdateVisible }),
    );
    await nextTick();
    expect(overlay()).toBeNull();

    await wrapper.find('button').trigger('click');
    await nextTick();

    expect(overlay()).toBeNull();
    expect(onUpdateVisible).toHaveBeenCalledWith(true);
  });

  it('opens when visible is true and reports update:visible on close', async () => {
    const onUpdateVisible = vi.fn();
    mountTemplate(
      `<ImageViewer
        :visible="visible"
        :images="['https://example.com/a.png']"
        @update:visible="onUpdateVisible"
      />`,
      { ImageViewer },
      () => ({ visible: ref(true), onUpdateVisible }),
    );
    await nextTick();
    expect(overlay()).toBeTruthy();

    const closeBtn = document.querySelector('[data-slot="image-viewer-close"]');
    expect(closeBtn).toBeTruthy();
    closeBtn!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await nextTick();

    expect(onUpdateVisible).toHaveBeenCalledWith(false);
    // controlled visible stays true until parent updates
    expect(overlay()).toBeTruthy();
  });

  it('opens with defaultVisible and stays closed by default', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" default-visible />`);
    await nextTick();
    expect(overlay()).toBeTruthy();
  });

  it('does not open when defaultVisible is false', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" :default-visible="false" />`);
    await nextTick();
    expect(overlay()).toBeNull();
    expect(content()).toBeNull();
  });
});

describe('multi image navigation', () => {
  it('switches images with next/prev arrows and shows index counter', async () => {
    const images = ['https://example.com/1.png', 'https://example.com/2.png', 'https://example.com/3.png'];
    mountTemplate(`<ImageViewer :images="images" default-open />`, { ImageViewer }, () => ({ images }));
    await nextTick();

    expect(currentMainImageSrc()).toBe(images[0]);
    expect(document.body.textContent).toContain('1/3');

    const buttons = navButtons();
    const prevBtn = buttons[buttons.length - 2];
    const nextBtn = buttons[buttons.length - 1];

    nextBtn.click();
    await nextTick();
    expect(currentMainImageSrc()).toBe(images[1]);
    expect(document.body.textContent).toContain('2/3');

    prevBtn.click();
    await nextTick();
    expect(currentMainImageSrc()).toBe(images[0]);
    expect(document.body.textContent).toContain('1/3');
  });

  it('changes index when clicking a thumbnail', async () => {
    const images = ['https://example.com/1.png', 'https://example.com/2.png'];
    mountTemplate(`<ImageViewer :images="images" default-open />`, { ImageViewer }, () => ({ images }));
    await nextTick();

    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('[data-slot="image-viewer-body"] img'));
    expect(imgs.length).toBe(3);
    imgs[1].parentElement!.click();
    await nextTick();

    expect(currentMainImageSrc()).toBe(images[1]);
    expect(document.body.textContent).toContain('2/2');
  });
});

describe('transform controls', () => {
  it('zooms in, rotates and mirrors through footer buttons', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" default-open />`);
    await nextTick();

    const [mirrorBtn, rotateBtn] = footerButtons();
    expect(document.body.textContent).toContain('100%');

    // footer buttons: mirror, rotate, zoomOut, zoomIn, reset, download
    const zoomInBtn = footerButtons()[3];
    zoomInBtn.click();
    await nextTick();
    expect(document.body.textContent).toContain('120%');

    rotateBtn.click();
    await nextTick();
    const modalImage = document.querySelector<HTMLElement>('[data-slot="image-viewer-body"] img');
    expect(modalImage?.style.transform).toContain('rotate(-90deg)');

    mirrorBtn.click();
    await nextTick();
    const modalBox = modalImage?.parentElement as HTMLElement;
    expect(modalBox.style.transform).toContain('scaleX(-1)');
  });

  it('zooms out and resets to default scale', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" default-open />`);
    await nextTick();

    footerButtons()[2].click();
    await nextTick();
    expect(document.body.textContent).toContain('80%');

    footerButtons()[4].click();
    await nextTick();
    expect(document.body.textContent).toContain('100%');
  });

  it('calls custom onDownload with the current image url', async () => {
    const onDownload = vi.fn();
    mountTemplate(
      `<ImageViewer :images="['https://example.com/a.png']" :on-download="onDownload" default-open />`,
      { ImageViewer },
      () => ({ onDownload }),
    );
    await nextTick();

    const buttons = footerButtons();
    expect(buttons.length).toBe(6);
    buttons[buttons.length - 1].click();
    await nextTick();
    expect(onDownload).toHaveBeenCalledWith('https://example.com/a.png');
  });

  it('hides the download button when image download is false', async () => {
    const images = [{ mainImage: 'https://example.com/a.png', download: false }];
    mountTemplate(`<ImageViewer :images="images" default-open />`, { ImageViewer }, () => ({ images }));
    await nextTick();

    expect(footerButtons().length).toBe(5);
  });
});

describe('closing behaviors', () => {
  it('closes via close button and unmounts content', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" default-open />`);
    await nextTick();
    expect(content()).toBeTruthy();

    document
      .querySelector<HTMLElement>('[data-slot="image-viewer-close"]')!
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await vi.waitFor(() => {
      expect(content()).toBeNull();
    });
  });

  it('closes on Escape when closeOnEscKeydown is enabled', async () => {
    const wrapper = mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" default-open />`);
    await nextTick();
    expect(content()).toBeTruthy();

    await wrapper.trigger('keydown', { key: 'Escape' });
    await vi.waitFor(() => {
      expect(content()).toBeNull();
    });
  });

  it('keeps open on Escape when closeOnEscKeydown is false', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" :close-on-esc-keydown="false" default-open />`);
    await nextTick();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();
    expect(content()).toBeTruthy();
  });

  it('omits the close button when closeBtn is false', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" :close-btn="false" default-open />`);
    await nextTick();
    expect(document.querySelector('[data-slot="image-viewer-close"]')).toBeNull();
    expect(content()).toBeTruthy();
  });
});

describe('modeless mode', () => {
  it('renders modeless card without overlay and drags the window', async () => {
    mountTemplate(`<ImageViewer :images="['https://example.com/a.png']" mode="modeless" default-open />`);
    await nextTick();

    expect(document.querySelector('[data-slot="image-viewer-overlay"]')).toBeNull();
    const card = document.querySelector<HTMLElement>('[data-slot="image-viewer-card"]');
    const handle = document.querySelector<HTMLElement>('[data-slot="image-viewer-drag-handle"]');
    expect(card).toBeTruthy();
    expect(handle).toBeTruthy();
    card!.getBoundingClientRect = () =>
      ({ x: 100, y: 80, left: 100, top: 80, width: 400, height: 300, right: 500, bottom: 380 } as DOMRect);

    handle!.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, button: 0, clientX: 150, clientY: 120 }));
    document.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 250, clientY: 170 }));
    await nextTick();

    expect(card!.style.left).toBe('200px');
    expect(card!.style.top).toBe('130px');
  });
});

describe('controller adapter', () => {
  it('bridges controller snapshots and index triggers into Vue reactivity', async () => {
    const onIndexChange = vi.fn();
    const wrapper = mountTemplate(
      `<button type="button" @click="onNext">Next</button>
       <span data-testid="current-index">{{ currentIndex }}</span>`,
      {},
      () => {
        return useImageViewerController(
          {
            onIndexChange: (index: number, context: { trigger: string }) => onIndexChange(index, context),
          },
          computed(() => 2),
        );
      },
    );
    await nextTick();

    await wrapper.find('button').trigger('click');
    expect(wrapper.find('[data-testid="current-index"]').text()).toBe('1');
    expect(onIndexChange).toHaveBeenCalledWith(1, { trigger: 'next' });
  });
});
