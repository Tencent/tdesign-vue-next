import type { ComputedRef, Ref } from 'vue';
import type {
  ImageViewerControllerActions,
  ImageViewerControllerChange,
  ImageViewerControllerSnapshot,
  TdImageViewerControllerProps,
} from '@tdesign/atomic-shared';
import { onBeforeUnmount, computed, ref, watch } from 'vue';
import { bindImageViewerDragListeners, createImageViewerActions, ImageViewerController } from '@tdesign/atomic-shared';

export type UseImageViewerControllerProps = TdImageViewerControllerProps;

export interface UseImageViewerControllerReturn extends ImageViewerControllerActions {
  controller: ImageViewerController;
  currentIndex: Ref<number>;
  isMultiple: ComputedRef<boolean>;
  scale: Ref<number>;
  rotate: Ref<number>;
  mirror: Ref<number>;
  translate: Ref<ImageViewerControllerSnapshot['translate']>;
}

/** Vue reactive adapter for the framework-agnostic ImageViewerController. */
export function useImageViewerController(
  props: UseImageViewerControllerProps,
  total: ComputedRef<number>,
): UseImageViewerControllerReturn {
  const controller = new ImageViewerController({
    total: total.value,
    defaultIndex: props.defaultIndex,
    imageScale: props.imageScale,
  });
  const initial = controller.getSnapshot();
  const currentIndex = ref(initial.currentIndex);
  const isMultipleValue = ref(initial.isMultiple);
  const scale = ref(initial.scale);
  const rotate = ref(initial.rotate);
  const mirror = ref(initial.mirror);
  const translate = ref(initial.translate);

  const syncSnapshot = () => {
    const snapshot = controller.getSnapshot();
    currentIndex.value = snapshot.currentIndex;
    isMultipleValue.value = snapshot.isMultiple;
    scale.value = snapshot.scale;
    rotate.value = snapshot.rotate;
    mirror.value = snapshot.mirror;
    translate.value = snapshot.translate;
  };

  const unsubscribe = controller.subscribe((change: ImageViewerControllerChange) => {
    syncSnapshot();
    if (change.type === 'index') {
      props.onIndexChange?.(change.index, { trigger: change.trigger });
    }
  });
  const unbindDragListeners = bindImageViewerDragListeners(controller);
  onBeforeUnmount(() => {
    unsubscribe();
    unbindDragListeners();
  });

  watch(total, (value) => controller.setTotal(value));
  watch(
    () => props.index,
    (value) => controller.setControlledIndex(value),
    { immediate: true },
  );
  watch(
    () => props.imageScale,
    (value) => controller.setImageScale(value),
    { deep: true },
  );

  return {
    controller,
    currentIndex,
    isMultiple: computed(() => isMultipleValue.value),
    scale,
    rotate,
    mirror,
    translate,
    ...createImageViewerActions(controller),
  };
}
