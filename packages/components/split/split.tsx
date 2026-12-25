import {
  CSSProperties,
  VNode,
  cloneVNode,
  computed,
  defineComponent,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  watch,
} from 'vue';
import { useChildComponentSlots, usePrefixClass, useResizeObserver, useTNodeJSX } from '@tdesign/shared-hooks';
import {
  fitSplitSizes,
  getSplitAvailableSize,
  getSplitContainerSize,
  getSplitDefaultSizes,
  getSplitEventPoint,
  getSplitPanelBounds,
  getSplitResizedSizes,
  isSplitDividerResizable,
  normalizeSplitSizes,
  type SplitPanelConfig,
  type SplitPanelSize,
} from '@tdesign/common-js/split/utils';
import props from './props';

export default defineComponent({
  name: 'TSplit',
  props,
  setup(props, { expose }) {
    const componentName = usePrefixClass('split');
    const renderTNodeJSX = useTNodeJSX();
    const getChildComponentByName = useChildComponentSlots();
    const splitRef = ref<HTMLElement>();
    const sizes = ref<number[]>([]);
    const previewSizes = ref<number[]>([]);
    const draggingIndex = ref(-1);
    const lastAvailableSize = ref(0);
    let panelCount = 0;
    let dragStartPoint = 0;
    let dragLastPoint = 0;
    let dragStartSizes: number[] = [];
    let resizeObserverReady = false;
    let renderedPanels: VNode[] = [];
    let bodyCursor = '';
    let bodyUserSelect = '';
    let hasDragListeners = false;

    const isVertical = computed(() => props.direction === 'vertical');

    const getPanels = () => renderedPanels;

    // 分割条外层不占位，面板可以铺满容器，可见宽度由内部节点实现
    const getSplitSize = () => Math.max(0, props.splitSize);

    const getAvailableSize = () =>
      getSplitAvailableSize(getSplitContainerSize(splitRef.value, isVertical.value), getPanels().length);

    // 模板中以短横线写法（如 default-size）传入时，vnode props 的键名不会被转换成驼峰，需要同时兼容两种写法
    const getPanelProps = (panel: VNode) => {
      const normalizedProps: Record<string, unknown> = {};
      Object.keys(panel.props || {}).forEach((key) => {
        const value = (panel.props as Record<string, unknown>)[key];
        normalizedProps[key] = value;
        if (key.includes('-'))
          normalizedProps[key.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase())] = value;
      });
      return normalizedProps;
    };

    const getPanelConfig = (panel?: VNode): SplitPanelConfig | undefined => {
      if (!panel) return undefined;
      const panelProps = getPanelProps(panel);
      return {
        defaultSize: panelProps.defaultSize as SplitPanelSize | undefined,
        min: panelProps.min as SplitPanelSize | undefined,
        max: panelProps.max as SplitPanelSize | undefined,
        resizable: panelProps.resizable as boolean | undefined,
      };
    };

    const getPanelBounds = (panel: VNode, total: number) =>
      getSplitPanelBounds(getPanelConfig(panel), props.panelSize, total);

    const fitSizes = (requestedSizes: SplitPanelSize[], panels = getPanels()) => {
      const total = getAvailableSize();
      if (!panels.length) return [];
      const bounds = panels.map((panel) => getPanelBounds(panel, total));
      return fitSplitSizes(requestedSizes, total, bounds);
    };

    const getDefaultSizes = (panels = getPanels()): SplitPanelSize[] =>
      getSplitDefaultSizes(panels.map((panel) => getPanelConfig(panel) ?? {}));

    const initializeSizes = () => {
      const panels = getPanels();
      panelCount = panels.length;
      const nextSizes = fitSizes(getDefaultSizes(panels), panels);
      sizes.value = nextSizes;
      lastAvailableSize.value = getAvailableSize();
      resizeObserverReady = Boolean(lastAvailableSize.value);
    };

    const setSizes = (newSizes: SplitPanelSize[]) => {
      const panels = getPanels();
      const normalizedSizes = normalizeSplitSizes(newSizes, panels.length);
      sizes.value = fitSizes(normalizedSizes, panels);
      lastAvailableSize.value = getAvailableSize();
    };

    const reset = () => {
      sizes.value = fitSizes(getDefaultSizes());
    };

    const getSizes = () => [...sizes.value];

    const isDividerResizable = (index: number, panels = getPanels()) =>
      isSplitDividerResizable(getPanelConfig(panels[index]), getPanelConfig(panels[index + 1]));

    const getResizedSizes = (index: number, offset: number, sourceSizes: number[]) => {
      const panels = getPanels();
      const total = getAvailableSize();
      return getSplitResizedSizes(
        index,
        offset,
        sourceSizes,
        total,
        panels.map((panel) => getPanelConfig(panel) ?? {}),
        props.panelSize,
      );
    };

    const removeDragListeners = () => {
      if (!hasDragListeners) return;
      document.removeEventListener('mousemove', handleDragMove);
      document.removeEventListener('mouseup', handleDragEnd);
      document.removeEventListener('touchmove', handleDragMove);
      document.removeEventListener('touchend', handleDragEnd);
      document.removeEventListener('touchcancel', handleDragEnd);
      document.body.style.cursor = bodyCursor;
      document.body.style.userSelect = bodyUserSelect;
      hasDragListeners = false;
    };

    const handleDragMove = (event: MouseEvent | TouchEvent) => {
      if (draggingIndex.value < 0) return;
      if ('cancelable' in event && event.cancelable) event.preventDefault();
      dragLastPoint = getSplitEventPoint(event, isVertical.value);
      const offset = dragLastPoint - dragStartPoint;
      const nextSizes = getResizedSizes(draggingIndex.value, offset, dragStartSizes);
      if (props.lazy) {
        previewSizes.value = nextSizes;
      } else {
        sizes.value = nextSizes;
      }
      props.onResize?.([...nextSizes]);
    };

    const handleDragEnd = () => {
      if (draggingIndex.value < 0) return;
      const finalSizes = props.lazy ? previewSizes.value : sizes.value;
      if (props.lazy) sizes.value = [...finalSizes];
      draggingIndex.value = -1;
      previewSizes.value = [];
      removeDragListeners();
      props.onResizeEnd?.([...finalSizes]);
    };

    const handleDragStart = (index: number, event: MouseEvent | TouchEvent) => {
      if (!isDividerResizable(index) || draggingIndex.value >= 0 || ('button' in event && event.button !== 0)) return;
      event.preventDefault();
      draggingIndex.value = index;
      dragStartPoint = getSplitEventPoint(event, isVertical.value);
      dragLastPoint = dragStartPoint;
      dragStartSizes = [...sizes.value];
      previewSizes.value = [...sizes.value];
      props.onResizeStart?.([...sizes.value]);
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      document.addEventListener('touchmove', handleDragMove, { passive: false });
      document.addEventListener('touchend', handleDragEnd);
      document.addEventListener('touchcancel', handleDragEnd);
      hasDragListeners = true;
      bodyCursor = document.body.style.cursor;
      bodyUserSelect = document.body.style.userSelect;
      document.body.style.cursor = isVertical.value ? 'row-resize' : 'col-resize';
      document.body.style.userSelect = 'none';
    };

    const handleKeydown = (index: number, event: KeyboardEvent) => {
      const decreaseKey = isVertical.value ? 'ArrowUp' : 'ArrowLeft';
      const increaseKey = isVertical.value ? 'ArrowDown' : 'ArrowRight';
      if (![decreaseKey, increaseKey].includes(event.key) || !isDividerResizable(index)) return;
      event.preventDefault();
      const offset = event.key === increaseKey ? 10 : -10;
      props.onResizeStart?.([...sizes.value]);
      const nextSizes = getResizedSizes(index, offset, sizes.value);
      sizes.value = nextSizes;
      props.onResize?.([...nextSizes]);
      props.onResizeEnd?.([...nextSizes]);
    };

    const handleContainerResize = () => {
      const panels = getPanels();
      const availableSize = getAvailableSize();
      if (!panels.length || !availableSize) return;
      if (!resizeObserverReady || sizes.value.length !== panels.length || !lastAvailableSize.value) {
        resizeObserverReady = true;
        initializeSizes();
        return;
      }
      if (Math.abs(availableSize - lastAvailableSize.value) < 0.5) return;
      const ratio = availableSize / lastAvailableSize.value;
      sizes.value = fitSizes(
        sizes.value.map((size) => size * ratio),
        panels,
      );
      if (draggingIndex.value >= 0) {
        if (props.lazy) {
          previewSizes.value = fitSizes(
            previewSizes.value.map((size) => size * ratio),
            panels,
          );
        }
        // 缩放后从当前预览和指针位置继续拖拽，避免旧尺寸覆盖缩放结果。
        dragStartSizes = [...(props.lazy ? previewSizes.value : sizes.value)];
        dragStartPoint = dragLastPoint;
      }
      lastAvailableSize.value = availableSize;
    };

    useResizeObserver(splitRef, handleContainerResize);

    watch(
      () => [props.direction, props.splitSize],
      () => {
        nextTick(() => initializeSizes());
      },
    );

    onMounted(() => {
      initializeSizes();
    });
    onUpdated(() => {
      const nextPanelCount = getPanels().length;
      if (nextPanelCount !== panelCount) nextTick(() => initializeSizes());
    });
    onBeforeUnmount(removeDragListeners);

    expose({ getSizes, reset, setSizes });

    const renderDragger = () =>
      renderTNodeJSX('draggerIcon', {
        defaultNode: <span class={`${componentName.value}__dragger-default`} />,
      });

    const renderDivider = (index: number, panels: VNode[]) => {
      const resizable = isDividerResizable(index, panels);
      const isDragging = draggingIndex.value === index;
      const offset =
        props.lazy && isDragging && previewSizes.value.length ? previewSizes.value[index] - sizes.value[index] : 0;
      const splitSize = getSplitSize();
      // 外层不占位，只作为定位锚点；lazy 拖拽时的位移也作用在外层，让可见分割条跟随手势
      const anchorStyle: CSSProperties = offset
        ? { transform: isVertical.value ? `translateY(${offset}px)` : `translateX(${offset}px)` }
        : undefined;
      // 可见分割条与可拖拽区域由内部节点实现，尺寸等于 splitSize
      const innerStyle: CSSProperties = {
        ...(props.splitStyle as CSSProperties),
        ...(isVertical.value ? { height: `${splitSize}px` } : { width: `${splitSize}px` }),
      };

      return (
        <div key={`split-bar-${index}`} class={`${componentName.value}__bar`} style={anchorStyle}>
          <div
            class={[
              `${componentName.value}__bar-inner`,
              props.splitClassName,
              { [`${componentName.value}__bar-inner--disabled`]: !resizable },
            ]}
            style={innerStyle}
            role="separator"
            aria-orientation={isVertical.value ? 'horizontal' : 'vertical'}
            aria-valuenow={Math.round(sizes.value[index] || 0)}
            tabindex={resizable ? 0 : -1}
            onMousedown={(event: MouseEvent) => handleDragStart(index, event)}
            onTouchstart={(event: TouchEvent) => handleDragStart(index, event)}
            onKeydown={(event: KeyboardEvent) => handleKeydown(index, event)}
          >
            <span class={`${componentName.value}__dragger`}>{renderDragger()}</span>
          </div>
        </div>
      );
    };

    return () => {
      const panels = getChildComponentByName('SplitPanel');
      renderedPanels = panels;
      const children = panels.flatMap((panel, index) => {
        const size = sizes.value[index];
        const panelStyle: CSSProperties = size === undefined ? { flex: '1 1 0' } : { flex: `0 0 ${size}px` };
        const nodes = [cloneVNode(panel, { key: panel.key ?? `split-panel-${index}`, style: panelStyle })];
        if (index < panels.length - 1) nodes.push(renderDivider(index, panels));
        return nodes;
      });

      return (
        <div
          ref={splitRef}
          class={[componentName.value, `${componentName.value}--${props.direction}`]}
          data-dragging={draggingIndex.value >= 0 ? '' : undefined}
        >
          {children}
        </div>
      );
    };
  },
});
