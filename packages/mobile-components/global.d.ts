import type { DialogApi } from './dialog';
import type { MessagePlugin } from './message';
import type { ToastPlugin } from './toast';

// 移动端插件全局属性类型增强，随发布产物提供给使用方，不参与 monorepo 共享类型检查。
declare module 'vue' {
  export interface ComponentCustomProperties {
    $dialog: DialogApi;
    $message: typeof MessagePlugin;
    $toast: typeof ToastPlugin;
  }
}

export {};
