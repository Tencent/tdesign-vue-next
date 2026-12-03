:: BASE_DOC ::

## API

### Popup Props

name | type | default | description | required
-- | -- | -- | -- | --
attach | String / Function | 'body' | Typescript: `AttachNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
closeBtn | Boolean / Slot / Function | - | Typescript: `boolean \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
closeOnOverlayClick | Boolean | true | \- | N
destroyOnClose | Boolean | false | \- | N
duration | Number | 240 | \- | N
maxWidth | String / Number | - | Maximum width of the popup. Only applies to top and bottom placements. | N
overlayProps | Object | {} | Typescript: `OverlayProps`，[Overlay API Documents](./overlay?tab=api). [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/popup/type.ts) | N
placement | String | top | options: top/left/right/bottom/center | N
preventScrollThrough | Boolean | true | \- | N
showOverlay | Boolean | true | \- | N
transitionName | String | - | \- | N
visible | Boolean | - | `v-model` and `v-model:visible` is supported. Typescript: `boolean` | N
defaultVisible | Boolean | - | uncontrolled property. Typescript: `boolean` | N
zIndex | Number | - | \- | N
onClose | Function |  | Typescript: `(context: { e: MouseEvent }) => void`<br/> | N
onClosed | Function |  | Typescript: `() => void`<br/> | N
onOpen | Function |  | Typescript: `() => void`<br/> | N
onOpened | Function |  | Typescript: `() => void`<br/> | N
onVisibleChange | Function |  | Typescript: `(visible: boolean, trigger: PopupSource)  => void`<br/>[see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/popup/type.ts). <br/>`type PopupSource = 'close-btn' \| 'overlay' \| 'document'`<br/> | N

### Popup Events

name | params | description
-- | -- | --
close | `(context: { e: MouseEvent })` | \-
closed | \- | \-
open | \- | \-
opened | \- | \-
visible-change | `(visible: boolean, trigger: PopupSource) ` | [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/popup/type.ts). <br/>`type PopupSource = 'close-btn' \| 'overlay' \| 'document'`<br/>

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
-- | -- | --
--td-popup-bg-color | @bg-color-container | -
--td-popup-border-radius | @radius-extraLarge | -
--td-popup-close-btn-color | @text-color-primary | -
