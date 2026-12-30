import { shallowRef, computed, watch, unref, type Component, type Ref, type ComputedRef } from 'vue';

interface UseRegistrationListenerOptions {
  /** 组件唯一标识 */
  componentKey: string | Ref<string> | ComputedRef<string>;
  /** 监听的事件名称 */
  eventName: string;
  /** 事件 detail 中的键名 */
  eventDetailKey: string;
  /** 获取渲染函数的方法 */
  getRenderFunction: (key: string) => Component | null;
}

interface UseRegistrationListenerResult {
  /** 是否已注册 */
  isRegistered: Ref<boolean>;
  /** 缓存的 Memo 组件 */
  MemoizedComponent: Ref<Component | null>;
}

/**
 * 动态注册监听 Hook
 * 统一处理 Activity 和 Toolcall 的动态注册逻辑
 */
export function useRegistrationListener(options: UseRegistrationListenerOptions): UseRegistrationListenerResult {
  const { componentKey, eventName, eventDetailKey, getRenderFunction } = options;

  const MemoizedComponent = shallowRef<Component | null>(null);
  const isRegistered = computed(() => !!MemoizedComponent.value);

  watch(
    () => unref(componentKey),
    (key, _, onCleanup) => {
      // 同一条消息可能切换组件类型。先检查新 key，避免错过已触发的注册事件。
      const resolveComponent = () => {
        MemoizedComponent.value = getRenderFunction(key);
        return !!MemoizedComponent.value;
      };
      if (resolveComponent() || typeof window === 'undefined') return;

      const handleRegistered: EventListener = (event) => {
        if ((event as CustomEvent).detail?.[eventDetailKey] === key && resolveComponent()) {
          window.removeEventListener(eventName, handleRegistered);
        }
      };

      window.addEventListener(eventName, handleRegistered);
      onCleanup(() => window.removeEventListener(eventName, handleRegistered));
    },
    { immediate: true },
  );

  return { isRegistered, MemoizedComponent };
}
