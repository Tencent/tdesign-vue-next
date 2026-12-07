:: BASE_DOC ::

## API

### PullDownRefresh Props

name | type | default | description | required
-- | -- | -- | -- | --
disabled | Boolean | false | disabled pull down refresh | N
loadingBarHeight | String / Number | 50 | \- | N
loadingProps | Object | - | Typescript: `LoadingProps`，[Loading API Documents](./loading?tab=api). [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/pull-down-refresh/type.ts) | N
loadingTexts | Array | [] | Typescript: `string[]` | N
maxBarHeight | String / Number | 80 | \- | N
refreshTimeout | Number | 3000 | \- | N
successDuration | String / Number | 500 | \- | N
value | Boolean | false | `v-model` and `v-model:value` is supported | N
defaultValue | Boolean | false | uncontrolled property | N
onChange | Function |  | Typescript: `(value: boolean) => void`<br/> | N
onRefresh | Function |  | Typescript: `() => void`<br/> | N
onScrolltolower | Function |  | Typescript: `() => void`<br/> | N
onTimeout | Function |  | Typescript: `() => void`<br/> | N

### PullDownRefresh Events

name | params | description
-- | -- | --
change | `(value: boolean)` | \-
refresh | \- | \-
scrolltolower | \- | \-
timeout | \- | \-

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
-- | -- | --
--td-pull-down-refresh-color | @text-color-placeholder | -
