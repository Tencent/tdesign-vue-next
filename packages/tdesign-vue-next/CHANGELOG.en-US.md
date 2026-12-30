---
title: Changelog
spline: explain
toc: false
docClass: timeline
---

## 🌈 1.22.0 `2026-12-30`

### 🚀 Features

- `DateRangePicker`: Added `onClear` event @Wesley-0808 ([#7199](https://github.com/Tencent/tdesign-vue-next/pull/7199))
- `Locale`: Added French (fr_FR), German (de_DE), Vietnamese (vi_VN), Portuguese (pt_BR), and Turkish (tr_TR) language packs @NesRove @ytahirkose ([common#2696](https://github.com/Tencent/tdesign-common/pull/2696))  ([common#2822](https://github.com/Tencent/tdesign-common/pull/2822))
- `Progress`: Supports setting the line width of a circular progress bar using a pixel string @lanqing431 ([#7147](https://github.com/Tencent/tdesign-vue-next/pull/7147))
- `Tabs`: Supports setting the scroll position of the selected tab under left and right layouts via `scrollPosition` @hushu1232 ([#7215](https://github.com/Tencent/tdesign-vue-next/pull/7215))

### 🐞 Bug Fixes

- `DatePicker`:
  - Fixed the issue where `onFocus` and `onBlur` were triggered repeatedly during date range selection @Wesley-0808 ([#7199](https://github.com/Tencent/tdesign-vue-next/pull/7199))
- `DateRangePicker`:
  - Fixed the issue where `onPick` was not triggered when hours, minutes, and seconds were selected @Wesley-0808 ([#7199](https://github.com/Tencent/tdesign-vue-next/pull/7199))
- `Dropdown`: Fixed the issue where `closest is not a function` was thrown when hovering was restored with delay in a multi-level menu @faizkhairi ([#7206](https://github.com/Tencent/tdesign-vue-next/pull/7206))
- `Popup`:
  - Fixed the issue where callbacks could still be triggered by external trigger elements after switching between Popup and Tooltip, or by old nodes after unmounting @RSS1102 ([#7172](https://github.com/Tencent/tdesign-vue-next/pull/7172))
  - Fixed the issue where `onScrollToBottom` was called repeatedly on consecutive bottom touches, and callbacks were still triggered after unmounting @cdzdd ([#7207](https://github.com/Tencent/tdesign-vue-next/pull/7207))
- `RangeInput`: Fixed the issue where the value could still be modified via the regular clear button even when in read-only mode @yunfeizhu ([#7182](https://github.com/Tencent/tdesign-vue-next/pull/7182))
- `Select`: Fixed the issue where pressing Enter after highlighting an option using arrow keys could not select it @Steven-267 ([#7168](https://github.com/Tencent/tdesign-vue-next/pull/7168))
- `Tag`: Fixed the issue where clicking the close icon did not trigger `onClose` after `tag.closeIcon` was globally configured via `ConfigProvider` @RSS1102 ([#6971](https://github.com/Tencent/tdesign-vue-next/pull/6971))
- `TagInput`: Fixed the issue where the clear button was not displayed when restrictions were lifted after initial disabling or making it read-only @yunfeizhu ([#7170](https://github.com/Tencent/tdesign-vue-next/pull/7170))
- `Upload`: Fixed the issue where the maximum width limit for drag-and-drop upload text was ineffective @RSS1102 ([common#2840](https://github.com/Tencent/tdesign-common/pull/2840))

### 🚧 Others

- `DatePicker`: Adjusted the event firing order; `onClear`, `onPick`, and `onPresetClick` have all been moved to fire before `onChange`. Businesses that previously relied on this firing order should note this change ⚠️ @Wesley-0808 ([#7199](https://github.com/Tencent/tdesign-vue-next/pull/7199))
- `DateRangePicker`: Adjusted `onPresetClick` to fire before `onChange`. Businesses that previously relied on this firing order should note this change ⚠️ @Wesley-0808 ([#7199](https://github.com/Tencent/tdesign-vue-next/pull/7199))

## 🌈 1.21.1 `2026-12-08`

### 🐞 Bug Fixes

- `Dropdown`: Improved the mouse interaction experience when moving diagonally into and out of multi-level pop-up menus, preventing accidental switching or closing of the menu panel when passing by items or gaps in the same level of menu @uyarn ([#7040](https://github.com/Tencent/tdesign-vue-next/pull/7040))
- `Menu`: Improved the mouse interaction experience when moving diagonally into and out of multi-level pop-up menus, preventing accidental switching or closing of the menu panel when passing by items or gaps in the same level of menu @RSS1102 ([#7040](https://github.com/Tencent/tdesign-vue-next/pull/7040))

## 🌈 1.21.0 `2026-12-03`

### 🚀 Features

- `Checkbox`: The icons inside this component have been optimized to use SVG resources, improving consistency in appearance @uyarn @RylanBot ([#7039](https://github.com/Tencent/tdesign-vue-next/pull/7039))
- `Scrollbar`: A new `Scrollbar` component has been added @Wesley-0808 ([#7084](https://github.com/Tencent/tdesign-vue-next/pull/7084))
- `Split`: A new Split panel component has been added @uyarn ([#7088](https://github.com/Tencent/tdesign-vue-next/pull/7088))
- `Table`: 
    - For editable tables, a new `blur` type has been added to the validateTrigger option @uyarn ([#7128](https://github.com/Tencent/tdesign-vue-next/pull/7128))
    - Enhance shadow effects for tables with fixed columns @uyarn ([common#2804](https://github.com/Tencent/tdesign-common/pull/2804))

### 🐞 Bug Fixes

- `i18n`: Fixed incorrect Korean translations @wonjangcloud9 ([common#2804](https://github.com/Tencent/tdesign-common/pull/2804))
- `Button`: Fixed style issues with small circular buttons @Hstealth ([#7092](https://github.com/Tencent/tdesign-vue-next/pull/7092))
- `Dialog`: Fixed an issue where nodes were not properly cleaned up after the dialog was closed, leading to memory leaks @lanqing431 ([#7119](https://github.com/Tencent/tdesign-vue-next/pull/7119))
- `Drawer`:
  - Fixed the issue where scrolling was still possible on the background page when `preventScrollThrough` was enabled @lnuxe ([#7050](https://github.com/Tencent/tdesign-vue-next/pull/7050))
  - Fixed an error in how `drawerClassName` was applied to nodes; it now affects only the internal nodes, resulting in the same behavior as other similar components like Dialog. Those who previously applied `drawerClassName` using incorrect logic should be aware of this change ⚠️ @lnuxe ([#7086](https://github.com/Tencent/tdesign-vue-next/pull/7086))
- `Input`: Fixed an issue where the right input field was obscured when hovering over the left input field in a combined input box @RSS1102 ([#7121](https://github.com/Tencent/tdesign-vue-next/pull/7121))
- `InputNumber`: Fixed an issue where inputs below the minimum value value were not corrected after losing focus in large-number mode @yunfeizhu ([#7098](https://github.com/Tencent/tdesign-vue-next/pull/7098))
- `RangeInput`: Fixed an issue where clearing one side accidentally deleted values from the other side and triggered change callbacks repeatedly @yunfeizhu ([#7102](https://github.com/Tencent/tdesign-vue-next/pull/7102))
- `Select`: Fixed an issue where the selected item was not automatically scrolled to when reopening a dropdown with grouping options @Hstealth ([#7095](https://github.com/Tencent/tdesign-vue-next/pull/7095))
- `Table`: Fixed an issue where scrollable content was visible through fixed columns when a transparent theme color was used for the selection background @Huuyii-sleeping ([common#2807](https://github.com/Tencent/tdesign-common/pull/2807))
- `Transfer`:
  - Fixed an issue where no results were displayed despite matches found after paging @yunfeizhu ([#7055](https://github.com/Tencent/tdesign-vue-next/pull/7055))
  - Fixed an issue where searching and paging were still possible even after the component was disabled @yunfeizhu ([#7091](https://github.com/Tencent/tdesign-vue-next/pull/7091))
- `Typography`: Fixed issues where, when `ellipsis` and `copyable` were both enabled for `Text`, the copy button ended up on the next line below the text and the container height became abnormal; also fixed an issue where the title style was lost when `ellipsis` was enabled for `Title` @liweijie0812 ([#7125](https://github.com/Tencent/tdesign-vue-next/pull/7125))

## 🌈 1.20.11 `2026-11-05`

### 🚀 Features

- `Cascader`: Supports `bigint` values for selections @RSS1102 ([#7017](https://github.com/Tencent/tdesign-vue-next/pull/7017))
- `Tree`: 
    - Fixed the logic in version `1.20.10` that prevented child nodes from being considered in parent node evaluations; added `checkAllAffectedBy` to allow configuration of whether child nodes should be included in the determination of full/selective states for parent nodes, with the default value set to `all`, consistent with versions `1.20.9` and earlier @RSS1102 ([#7031](https://github.com/Tencent/tdesign-vue-next/pull/7031))
    - Supports `bigint` values for node data @RSS1102 ([#7017]
- `TreeSelect`: Supports `bigint` values for selections @RSS1102 ([#7017](https://github.com/Tencent/tdesign-vue-next/pull/7017))

### 🐞 Bug Fixes

- Fixed the issue where the diagonal corner animation of multiple components could not fill the container completely @RylanBot ([#7011](https://github.com/Tencent/tdesign-vue-next/pull/7011))
- `Form`: Fixed the problem where error messages reappeared after calling `clearValidate`, even when asynchronous validation was still in progress @FOWEPJF255 ([#7010](https://github.com/Tencent/tdesign-vue-next/pull/7010))
- `Link`: Fixed the issue where clicking on elements while they were disabled could still trigger actions such as Popconfirm @PointerL ([#7020](https://github.com/Tencent/tdesign-vue-next/pull/7020))
- `Select`: Fixed the problem where options could still be selected and the `change` event could be triggered even when the dropdown panel was dynamically disabled after it had been opened @Xapollon430 ([#7041](https://github.com/Tencent/tdesign-vue-next/pull/7041))
- `Table`: Fixed issues caused by the `validateTableData` method failing to retrieve the latest data after version `1.20.5`, resulting in functional abnormalities @uyarn ([#7044](https://github.com/Tencent/tdesign-vue-next/pull/7044))
- `Tree`: Supports `bigint` values for node data; fixed issues related to node activation, operations on nodes with zero values, and abnormal tree data due to mixed-type node values. @RSS1102 ([#7017](https://github.com/Tencent/tdesign-vue-next/pull/7017))
- `TreeSelect`:  Fixed issues related to the parsing of selected values for objects using custom keys, the expansion of parent nodes, and determining duplicate selections @RSS1102 ([#7019](https://github.com/Tencent/tdesign-vue-next/pull/7019))

### 🚧 Others

- `ColorPicker`: Adjusted the width of the color format selector to improve display by addressing issues of incomplete rendering @runoob-coder ([common#2726](https://github.com/Tencent/tdesign-common/pull/2726))
- `Empty`: Replaced built-in SVG files with icons from an icon library @liweijie0812 ([#7043](https://github.com/Tencent/tdesign-vue-next/pull/7043))

## 🌈 1.20.10 `2026-10-15`

### 🐞 Bug Fixes

- `Cascader`: Fixed a placeholder type warning triggered when expanding the panel if a numeric value does not exist in `options` @Blackn-L ([#6993](https://github.com/Tencent/tdesign-vue-next/pull/6993))
- `Dialog`: Fixed pressing Enter inside a Textarea to insert a line break incorrectly confirming the dialog when `confirmOnEnter` is enabled @lifuyue ([#6991](https://github.com/Tencent/tdesign-vue-next/pull/6991))
- `Form`: Fixed Form styling regressions introduced after version `1.20.8` @uyarn ([#7005](https://github.com/Tencent/tdesign-vue-next/pull/7005))
- `InputNumber`: Fixed empty input not restoring the value retained by the parent after losing focus, ensuring Slider numeric inputs correctly display the current value while inputs that accept empty values remain empty @dvd233 ([#6995](https://github.com/Tencent/tdesign-vue-next/pull/6995))
- `Table`: Fixed the `scrollToElement` method not supporting zero-valued row identifiers and incorrect positioning offsets during virtual scrolling @Blackn-L ([#6994](https://github.com/Tencent/tdesign-vue-next/pull/6994))
- `Tree`: 
  - Fixed an incorrect parent node select-all display when disabled child nodes exist @RSS1102 ([#6999](https://github.com/Tencent/tdesign-vue-next/pull/6999))
  - Fixed parent nodes not being included in the returned value when disabled child nodes exist and `valueMode` is set to `all` @RSS1102 ([#6999](https://github.com/Tencent/tdesign-vue-next/pull/6999))
- `TreeSelect`: Fixed values and tree checked states becoming out of sync after removing tags in `all` mode @dvd233 ([#6998](https://github.com/Tencent/tdesign-vue-next/pull/6998))

### 📝 Documentation

- `Comment`: Corrected the type description of the `avatar` property and removed the unsupported `AvatarProps` type @liweijie0812 ([#7008](https://github.com/Tencent/tdesign-vue-next/pull/7008))

## 🌈 1.20.9 `2026-09-30`

### 🚀 Features

- `Calendar`: The `value` property now supports setting a null value @uyarn ([#6986](https://github.com/Tencent/tdesign-vue-next/pull/6986))
- `ConfigProvider`: A new `attach` property has been added to enable unified configuration of the mounting nodes for Dialog, Drawer, Popup, and ImageViewer; component properties take precedence while the original default behaviors are retained @SadWood ([#6976](https://github.com/Tencent/tdesign-vue-next/pull/6976))

### 🐞 Bug Fixes

- `ColorPicker`: Fixed issues related to the boolean data type of `recentColors` as well as related warnings @liweijie0812 ([#6984](https://github.com/Tencent/tdesign-vue-next/pull/6984))
- `Dialog`: Fixed the problem where custom styles were not applied to the actual nodes after the plugin’s overlay was mounted @SadWood ([#6976](https://github.com/Tencent/tdesign-vue-next/pull/6976))
- `Drawer`: Fixed the problem where custom styles were not applied to the actual nodes after the plugin’s overlay was mounted @SadWood ([#6976](https://github.com/Tencent/tdesign-vue-next/pull/6976))
- `Form`: Fixed an issue where consecutive validation attempts failed when using regex patterns with `g` or `y` flags in the `pattern` setting @kwy404 ([#6982](https://github.com/Tencent/tdesign-vue-next/pull/6982))
- `Popup`: Fixed the problem where the popup closed accidentally when clicking on its content or when a nested popup was displayed within it in Shadow DOM environments @liweijie0812 ([#6980](https://github.com/Tencent/tdesign-vue-next/pull/6980))

## 🌈 1.20.8 `2026-09-17`

### 🚀 Features

- `Form`: A `--last` identifier is added to the last form field, ensuring that the `margin` style is applied correctly @Zn-Dk ([#6952](https://github.com/Tencent/tdesign-vue-next/pull/6952))

### 🐞 Bug Fixes

- `Breadcrumb`: Fixed the issue where the `icon` was compressed when long text was used. @dvd233 ([common #2687](https://github.com/Tencent/tdesign-common/pull/2687)） ([#6963](https://github.com/Tencent/tdesign-vue-next/pull/6963))
- `ColorPicker`: Improved the appearance of the input field when the alpha channel is enabled. @uyarn ([#6970](https://github.com/Tencent/tdesign-vue-next/pull/6970))
- `Dropdown`: Fixed the issue where the type of parameters passed to the `onClick` callback did not match what was actually used at runtime. @dvd233 ([#6959](https://github.com/Tencent/tdesign-vue-next/pull/6959))
- `Icon`: Corrected the layer ID error for the USB icon, which caused rendering issues in dark mode. @uyarn ([icons#298](https://github.com/Tencent/tdesign-icons/pull/298)) ([#6947](https://github.com/Tencent/tdesign-vue-next/pull/6947))
- `Menu`: Fixed errors related to the failure to render sub-menus in certain scenarios that occurred after the `1.20.7` version update. @dvd233 ([#6967](https://github.com/Tencent/tdesign-vue-next/pull/6967))
- `Swiper`: 
  - Fixed the issue where the `current` value of `0` was overridden by `defaultCurrent`. @zhangpaopao0609 ([#6889](https://github.com/Tencent/tdesign-vue-next/pull/6889))
  - Fixed the issue where custom navigation elements were not displayed when a function was passed as the `navigation` parameter. @zhangpaopao0609 ([#6889](https://github.com/Tencent/tdesign-vue-next/pull/6889))
- `Upload`: 
  - Fixed the issue where no progress updates were sent when `useMockProgress=false`. @anlyyao ([common#2690](https://github.com/Tencent/tdesign-common/pull/2690))
  - Fixed the issue where changes to the list of attached files were overwritten after automatic uploading, causing previously deleted files to reappear. @yunfeizhu ([#6969](https://github.com/Tencent/tdesign-vue-next/pull/6969))

## 🌈 1.20.7 `2026-08-27`

### 🐞 Bug Fixes

- `Select`: Fixed the issue where, after the event listener was updated, the change callback still called the old function. @engvuchen @Zn-Dk ([#6931](https://github.com/Tencent/tdesign-vue-next/pull/6931))
- `Space`: Passed the key of child nodes to the parent layer, resolving the problem of node mismatch when `v-if` child nodes changed.  @jaideeppyne ([#6936](https://github.com/Tencent/tdesign-vue-next/pull/6936))
- `Steps`:
  - Fixed issues with misaligned connection lines and inconsistent distances from the upper and lower icons when `layout='vertical'` was used. @RylanBot ([common#2670](https://github.com/Tencent/tdesign-common/pull/2670))
  - Fixed the problem of inconsistent line thicknesses between the default and selected states. @RylanBot ([common#2670](https://github.com/Tencent/tdesign-common/pull/2670))

### 📝 Documentation

- `Transfer`: Corrected the incorrect description of `target` in the context parameter of the change event’s callback in the documentation. @uyarn ([#6945](https://github.com/Tencent/tdesign-vue-next/pull/6945))

### 🚧 Others

- `Menu`: Changed the inline style of Menu to use the common style, and removed the overly generic --padding-left variable to facilitate customizations. @uyarn ([#6943](https://github.com/Tencent/tdesign-vue-next/pull/6943))

## 🌈 1.20.6 `2026-08-13`

### 🚀 Features

- `Comment`: Actions now support functions, and the rendering of TNode function nodes within arrays has been improved @RSS1102 ([#6915](https://github.com/Tencent/tdesign-vue-next/pull/6915))

### 🐞 Bug Fixes

- `Button`: 
  - The default `margin:0` and `z-index:0` values of this component have been removed @RylanBot ([common#2636](https://github.com/Tencent/tdesign-common/pull/2636))
  - The issue of insufficient spacing between custom SVG icons and text has been resolved @xy200303 ([common#2639](https://github.com/Tencent/tdesign-common/pull/2639))
  - The problem of the component losing focus when in the loading state has been fixed @luppyw ([#6912](https://github.com/Tencent/tdesign-vue-next/pull/6912))
- `Comment`: The issue of icons and text related to actions not being vertically centered has been resolved @RSS1102 ([#6915](https://github.com/Tencent/tdesign-vue-next/pull/6915))
- `Form`: The problem of rules with a `trigger` value of `all` not functioning properly has been fixed @RSS1102 ([#6862](https://github.com/Tencent/tdesign-vue-next/pull/6862))
- `Icon`: The issue of unexpected rendering due to overlapping transparency when multiple colors with alpha channels are used simultaneously has been resolved @uyarn ([#6878](https://github.com/Tencent/tdesign-vue-next/pull/6878))
- `Switch`: 
  - The problem of unhandled exceptions occurring when the beforeChange Promise is rejected has been fixed @kyui-azusa ([#6875](https://github.com/Tencent/tdesign-vue-next/pull/6875))
  - The issue of the change callback still invoking the old function after event listeners are updated has been resolved @engvuchen ([#6914](https://github.com/Tencent/tdesign-vue-next/pull/6914))
- `Table`: The problem that occurred after version `1.20.4`, where failing to modify rows explicitly led to corruption of the original data and thus impaired the editing functionality, has been fixed @uyarn ([#6919](https://github.com/Tencent/tdesign-vue-next/pull/6919))
- `Tabs`: The issue of tabs not being activated by default when `defaultValue` is set to `0` has been resolved @kyui-azusa ([#6866](https://github.com/Tencent/tdesign-vue-next/pull/6866))

## 🌈 1.20.5 `2026-07-23`

### 🐞 Bug Fixes

- `Dropdown`: Fixed the issue where custom `v-` directives did not work. @Wesley-0808 ([#6818](https://github.com/Tencent/tdesign-vue-next/pull/6818))

## 🌈 1.20.4 `2026-07-23`

### 🚀 Features

- `Tag`: The `title` parameter accepts `Boolean` values; if `false` is provided, the `title` will not be displayed, while if no value is provided or `true` is used, the default content will be shown. @Wesley-0808 ([#6822](https://github.com/Tencent/tdesign-vue-next/pull/6822))
- `Icon`: Add new icons `send-1-filled`、`send-1`、`star-1` 和 `star-1-filled` @RADWIMPS426 ([icon#250](https://github.com/Tencent/tdesign-icon/pull/250)) ([icon#255](https://github.com/Tencent/tdesign-icon/pull/255))

### 🐞 Bug Fixes

- `Checkbox`: Fixed the issue where the checkbox could still change its selected state even when it was disabled. @ZhuYuRan001 ([#6813](https://github.com/Tencent/tdesign-vue-next/pull/6813))
- `Dialog`: Fixed the problem where the styles of the outer `t-dialog__close` element affected the appearance of the custom closeBtn. @xuxiao1797 ([#6801](https://github.com/Tencent/tdesign-vue-next/pull/6801))
- `Drawer`: Fixed the issue where, in the `sizeDraggable` mode, releasing the mouse button outside the window caused the drawer’s size to continue adjusting. @xuxiao1797 ([#6789](https://github.com/Tencent/tdesign-vue-next/pull/6789))
- `Select`: Fixed the warning that appeared when using the Tab key to open the dropdown menu. @xuxiao1797 ([#6790](https://github.com/Tencent/tdesign-vue-next/pull/6790))
- `Swiper`: Fixed the logic error that occurred when there were only two items in the slideshow. @yuxi-ovo ([#6830](https://github.com/Tencent/tdesign-vue-next/pull/6830))
- `Table`: 
  - Fixed issues related to cells appearing incorrectly when virtual scrolling was used in conjunction with merged cells. @uyarn ([#6827](https://github.com/Tencent/tdesign-vue-next/pull/6827))
  - Fixed the problem where the validation status was lost when virtual scrolling was used with editable cells. @uyarn ([#6827](https://github.com/Tencent/tdesign-vue-next/pull/6827))
  - Fixed issues that arose after configuring `editableRowKeys`. @uyarn ([#6827](https://github.com/Tencent/tdesign-vue-next/pull/6827))
  - Fixed the issue where column dragging and sorting were not supported in tree tables. @uyarn ([#6832](https://github.com/Tencent/tdesign-vue-next/pull/6832))
- `TreeSelect`: Fixed errors in the parameters of the change event callback, as well as issues that did not match the documentation. @RSS1102 ([#6829](https://github.com/Tencent/tdesign-vue-next/pull/6829))
- `Typography`: Fixed the problem where the custom Tooltip’s display position was incorrect. @Wesley-0808 ([#6821](https://github.com/Tencent/tdesign-vue-next/pull/6821))

## 🌈 1.20.3 `2026-07-02`

### 🚀 Features

- `Button`: Improved the background color of outline and dashed buttons when hovered @RADWIMPS426 ([common#2569](https://github.com/Tencent/tdesign-common/pull/2569))
- `ConfigProvider`: 
  - A new `loading` property was added to globally configure the settings for the Loading component @uyarn ([#6749](https://github.com/Tencent/tdesign-vue-next/pull/6749))
  - The `dialog` property now includes `zIndex` and `placement` configurations @uyarn ([#6749](https://github.com/Tencent/tdesign-vue-next/pull/6749))

### 🐞 Bug Fixes

- `DatePicker`: Fixed padding issues in multi-selection mode, as well as improved the display of examples showing disabled times @uyarn ([#6759](https://github.com/Tencent/tdesign-vue-next/pull/6759))
- `DateRangePicker`: Resolved issues that occurred when `disabled` was set to an array of false values @uyarn ([#6759](https://github.com/Tencent/tdesign-vue-next/pull/6759))
- `Dialog`: 
  - Fixed the issue where pressing ESC would incorrectly close the dialog when using a Chinese input method inside it @uyarn ([#6740](https://github.com/Tencent/tdesign-vue-next/pull/6740))
  - Fixed the problem where internal component references were not accessible before the popup appeared after the update to version `1.20.2` @uyarn ([#6754](https://github.com/Tencent/tdesign-vue-next/pull/6754))
- `Drawer`: Fixed the issue where pressing ESC would incorrectly close the drawer when using an input method inside it @greymoth-jp ([#6756](https://github.com/Tencent/tdesign-vue-next/pull/6756))
- `Pagination`: Prevented the `onCurrentChange` event from being triggered when the current page was selected @betavs ([#6748](https://github.com/Tencent/tdesign-vue-next/pull/6748))
- `TagInput`: Fixed alignment issues when entering text alongside existing tags @DaZuiZui ([common#2564](https://github.com/Tencent/tdesign-common/pull/2564))
- `Textarea`: Fixed the issue of multiple textarea tags being rendered incorrectly in certain scenarios @liweijie0812 ([#6772](https://github.com/Tencent/tdesign-vue-next/pull/6772))
- `TimePicker`: Improved handling of situations where the initial time cannot be set to 0 @uyarn ([#6759](https://github.com/Tencent/tdesign-vue-next/pull/6759))
- `Tree`: Fixed the issue where guidance lines were not displayed correctly when draggable nodes were moved above or below disabled nodes @RylanBot ([common#2532](https://github.com/Tencent/tdesign-common/pull/2532))
- `Typography`: Fixed the problem where `tooltipProps` configurations did not take effect @liweijie0812 ([#6762](https://github.com/Tencent/tdesign-vue-next/pull/6762))

## 🌈 1.20.2 `2026-06-18`

### 🚀 Features

- The component for array-type input now supports using default values in case of null inputs @scffs ([#6717](https://github.com/Tencent/tdesign-vue-next/pull/6717))
- `HeadMenu`: A maximum height has been added to the sub-menu overlay; scroll bars will appear once this maximum height is exceeded @HaixingOoO ([common#2555](https://github.com/Tencent/tdesign-common/pull/2555))
- `InputNumber`: An `autofocus` attribute has been added @betavs ([#6722](https://github.com/Tencent/tdesign-vue-next/pull/6722))

### 🐞 Bug Fixes

- `Button`: Improve the ripple animation effect @uyarn ([#6661](https://github.com/Tencent/tdesign-vue-next/pull/6661))
- `Dialog`: The issue where certain functions were executed multiple times when the component was used through plugins has been fixed @betavs ([#6711](https://github.com/Tencent/tdesign-vue-next/pull/6711))
- `Form`: Style issues that occurred when `FormItem` was nested multiple times have been resolved @HaixingOoO  ([#6731](https://github.com/Tencent/tdesign-vue-next/pull/6731))
- `Menu`: The problem of abnormal menu length display after adding or removing menu items has been fixed @uyarn ([#6712](https://github.com/Tencent/tdesign-vue-next/pull/6712))
- `Table`: Errors in the translation of filter-related text have been corrected @liweijie0812 ([common#2553](https://github.com/Tencent/tdesign-common/pull/2553))

## 🌈 1.20.1 `2026-06-05`

### 🐞 Bug Fixes

- `Anchor`: Fixed an issue where the anchor list became active unexpectedly when scrolling to the bottom inside a container. @Wesley-0808 ([#6668](https://github.com/Tencent/tdesign-vue-next/pull/6668))
- `Dialog`: fixed an issue that `DialogPluginType` type has not been exported. @guozi9999 ([#6677](https://github.com/Tencent/tdesign-vue-next/pull/6677))
- `Drawer`:
  - fixed an issue that `DrawerPluginType` type has not been exported. @guozi9999 ([#6677](https://github.com/Tencent/tdesign-vue-next/pull/6677))
  - Fixed an issue where content wasn’t destroyed in the initial state when `destroyOnClose` was enabled. @Wesley-0808 ([#6702](https://github.com/Tencent/tdesign-vue-next/pull/6702))
- `ImageViewer`: Fixed an XSS vulnerability in the component. @uyarn ([#6698](https://github.com/Tencent/tdesign-vue-next/pull/6698))
- `InputNumber`: Fixed an issue where entering “0” didn’t trigger the `change` event when the initial value was an empty string. @guozi9999 ([#6679](https://github.com/Tencent/tdesign-vue-next/pull/6679))
- `Menu`: Fixed an issue with the spacing between menu icons and text. @liweijie0812 ([common#2512](https://github.com/Tencent/tdesign-common/pull/2512))
- `Pagination`: Fixed an issue where page changes were triggered repeatedly after using the “showJumper” feature and pressing Enter. @ruguoba ([#6671](https://github.com/Tencent/tdesign-vue-next/pull/6671))
- `Select`: Fixed an issue where the system’s auto-complete suggestions appeared while searching for filter options. @liweijie0812 ([#6699](https://github.com/Tencent/tdesign-vue-next/pull/6699))
- `Table`: Fixed an issue where `reserve-selected-row-on-paginate=false` didn’t take effect after data changes due to filtering. @RSS1102 ([#6687](https://github.com/Tencent/tdesign-vue-next/pull/6687))
- `Tag`: Fixed an issue where the default `title` content didn’t match the document description. @Wesley-0808 ([#6656](https://github.com/Tencent/tdesign-vue-next/pull/6656))
- `Watermark`: Fixed an issue where the watermark color was incorrect in certain situations. @Wesley-0808 ([#6669](https://github.com/Tencent/tdesign-vue-next/pull/6669))

## 🌈 1.20.0 `2026-05-14`

### 🚨 Breaking Changes

- `Message`: The `z-index` of the unified component has been changed to a more reasonable value of `6000`. Applications that rely on this property should be aware of this change. ⚠️ @RylanBot @liweijie0812 ([#6651](https://github.com/Tencent/tdesign-vue-next/pull/6651))

### 🚀 New Features

- `Cascader`: New `columnHeader` and `columnFooter` slots have been added, allowing customization of the header and footer content for each level of the panel. For details, see the usage examples. @RSS1102 ([#6297](https://github.com/Tencent/tdesign-vue-next/pull/6297))
- `ImageViewer`: Improvements have been made to the behavior of `ImageViewer`, now allowing images outside the viewport to be zoomed in centered. @RSS1102 ([#6406](https://github.com/Tencent/tdesign-vue-next/pull/6406))

### 🐞 Bug Fixes

- `DatePicker`: When the input field is cleared, the selected date is also cleared. @RSS1102 ([#6534](https://github.com/Tencent/tdesign-vue-next/pull/6534))
- `Dialog`:
  - Fixed an issue where dragging outside the modal’s header was allowed in modal scenarios. @ruguoba ([#6648](https://github.com/Tencent/tdesign-vue-next/pull/6648))
  - Fixed an issue with misaligned layers in non-modal scenarios. @Wesley-0808 @uyarn ([#6650](https://github.com/Tencent/tdesign-vue-next/pull/6650))
- `ImageViewer`: Fixed an issue where the default trigger image did not match the document description. @hmingv ([#6634](https://github.com/Tencent/tdesign-vue-next/pull/6634))
- `Table`: Fixed an issue where sorting local data caused old data to still be displayed after re-sorting. @LavenderDuskGlow ([#6537](https://github.com/Tencent/tdesign-vue-next/pull/6537))
- `Transfer`: Fixed issues related to the definition and default value of the `search` type. @RSS1102 ([#6629](https://github.com/Tencent/tdesign-vue-next/pull/6629))

### 📈 Performance Improvements

- `Card`: Rendering logic has been optimized to prevent duplicate rendering when the loading state changes. However, custom loading states will still cause re-rendering. @RSS1102 ([#6631](https://github.com/Tencent/tdesign-vue-next/pull/6631))

## 🌈 1.19.2 `2026-04-30`

### 🚀 Features

- `Dialog`: Modal dialog boxes now support dragging functionality. @nagisa77 ([#6615](https://github.com/Tencent/tdesign-vue-next/pull/6615))
- `RadioGroup`: Improved the styling of radio button groups when the `theme` is set to `button`, especially in vertical layouts. @uyarn @liweijie0812 ([#6606](https://github.com/Tencent/tdesign-vue-next/pull/6606))
- `Upload`: Added support for `.heic` image format. @uyarn ([common#2502](https://github.com/Tencent/tdesign-common/pull/2502))

### 🐞 Bug Fixes

- `Image`: Fixed an issue where the error message font size was incorrect. @liweijie0812 ([#6609](https://github.com/Tencent/tdesign-vue-next/pull/6609))
- `Table`: Fixed a problem where the table footer couldn’t be configured with multiple merging options. @uyarn ([#6616](https://github.com/Tencent/tdesign-vue-next/pull/6616))
- `Tabs`: Fixed an issue where the `draggable` API wasn’t functioning as intended. @uyarn ([#6610](https://github.com/Tencent/tdesign-vue-next/pull/6610))
- `Timeline`: Fixed an issue where icons weren’t aligned in certain scenarios. @nagisa77 ([#6613](https://github.com/Tencent/tdesign-vue-next/pull/6613))

## 🌈 1.19.1 `2026-04-14`

### 🐞 Bug Fixes

- `Dropdown` @RSS1102 ([#6600](https://github.com/Tencent/tdesign-vue-next/pull/6600))
   -  Fixed an issue where panelTopContentand panelBottomContentdo not scroll with panel content by default.
   - Fixed incorrect rendering position of multi-level dropdown menus when panelTopContentis configured.
- `Menu`: Fixed an issue where rendering of certain menu elements was incorrect after the `1.19.0` update @uyarn ([#6602](https://github.com/Tencent/tdesign-vue-next/pull/6602))
- `Slider`: Fixed a console warning that occurred when the label value was of function type @liweijie0812 ([#6601](https://github.com/Tencent/tdesign-vue-next/pull/6601))

## 🌈 1.19.0 `2026-04-10`

### 🚀 Features

- `HeadMenu`: Supports automatic folding and hiding when there are too many horizontal menu items, allowing more buttons to be displayed. @Wesley-0808 @uyarn ([#6530](https://github.com/Tencent/tdesign-vue-next/pull/6530))
- `RadioGroup`: Added the direction API to support vertical layout configuration. Please note that this feature currently works in conjunction with the radio theme only. @JefferyHcool ([#6568](https://github.com/Tencent/tdesign-vue-next/pull/6568))

### 🐞 Bug Fixes

- `DateRangePicker`: Fixed an issue where the `onChange` callback was triggered unnecessarily when the value didn’t change. @JefferyHcool ([#6551](https://github.com/Tencent/tdesign-vue-next/pull/6551))
- `EnhancedTable`: Fixed a problem where column configurations in tree-based tables weren’t responsive when used with `computed/ref`. @JefferyHcool ([#6578](https://github.com/Tencent/tdesign-vue-next/pull/6578))
- `InputNumber`: Fixed an issue where the field became empty after losing focus, but was incorrectly reset to its minimum value. @JefferyHcool ([#6582](https://github.com/Tencent/tdesign-vue-next/pull/6582))
- `Select`: Fixed an issue where updating the same option in `onSearch` didn’t update the UI properly. @LavenderDuskGlow ([#6535](https://github.com/Tencent/tdesign-vue-next/pull/6535))
- `Table`: Fixed an issue where the scroll bars in pagination tables within pop-ups were misaligned. @LavenderDuskGlow ([#6536](https://github.com/Tencent/tdesign-vue-next/pull/6536))
- `Tag`: Fixed the icon size to match the design specifications: 16px for large icons and 14px for small icons. @liweijie0812 ([#6589](https://github.com/Tencent/tdesign-vue-next/pull/6589))
- `TagInput`: Fixed an issue where the `suffix` wasn’t displayed on the right side when `excessTagsDisplayType="break-line"` was set. @RylanBot ([#6585](https://github.com/Tencent/tdesign-vue-next/pull/6585))
- `Transfer`: Fixed an issue related to selection behavior when the option value was an object. @hobostay ([#6587](https://github.com/Tencent/tdesign-vue-next/pull/6587))

## 🌈 1.18.6 `2026-03-23`

### 🚀 New Features

- `DatePicker`: A new `cell` API has been added, allowing for custom date cell formatting and lunar calendar display. For details, please refer to the examples. @Wesley-0808 ([#6495](https://github.com/Tencent/tdesign-vue-next/pull/6495))
- `DateRangePicker`: A new `cell` API has been added, allowing for custom date cell formatting and lunar calendar display. For details, please refer to the examples.  @Wesley-0808 ([#6495](https://github.com/Tencent/tdesign-vue-next/pull/6495))
- `TimePicker`: New `prefixIcon` and `suffixIcon` APIs have been added, enabling customization of the icons displayed before and after the selected time. @Wesley-0808 ([#6497](https://github.com/Tencent/tdesign-vue-next/pull/6497))
- `TimeRangePicker`: New `prefixIcon` and `suffixIcon` APIs have been added, enabling customization of the icons displayed before and after the selected time. @Wesley-0808 ([#6497](https://github.com/Tencent/tdesign-vue-next/pull/6497))

### 🐞 Bug Fixes

- `DatePicker`:
  - Fixed an issue where the `presets` slot wasn’t functioning properly, and the `onPresetClick` event wasn’t being triggered correctly. @ZTH520 ([#6490](https://github.com/Tencent/tdesign-vue-next/pull/6490))
  - Fixed an issue where millisecond values were lost due to format incompatibility. @Wesley-0808 ([common#2446](https://github.com/Tencent/tdesign-common/pull/2446))
- `Select`: Fixed an issue where using the `esc` key caused conflicts with the dialog’s shortcut keys. @Wesley-0808 ([#6496](https://github.com/Tencent/tdesign-vue-next/pull/6496))
- `Table`:
  - Fixed an issue where the Tooltip component caused the editable state to be unexpectedly disabled when ellipsis was enabled. @RSS1102 ([#6480](https://github.com/Tencent/tdesign-vue-next/pull/6480))
  - Fixed an issue where the table header always had a background color, regardless of the context. @Jie-echo ([#6504](https://github.com/Tencent/tdesign-vue-next/pull/6504))
- `Text`: Fixed an issue where the rendering position of the copy button became incorrect when both `copyable` and `ellipsis` were enabled. @uyarn ([#6522](https://github.com/Tencent/tdesign-vue-next/pull/6522))

## 🌈 1.18.5 `2026-03-12`

### 🐞 Bug Fixes

- `Tree`: Fixed an issue where blank spaces appeared during scrolling after enabling virtual scrolling in version 1.18.3 @uyarn ([#6483](https://github.com/Tencent/tdesign-vue-next/pull/6483))

## 🌈 1.18.4 `2026-03-11`

### 🐞 Bug Fixes

- `FormItem`: An issue where validation errors were triggered when used alone, causing errors in the console. @betavs ([#6467](https://github.com/Tencent/tdesign-vue-next/pull/6467))
- `Table`: Fixed an issue where the filtering function stopped working after the 1.18.3 version update. @betavs ([#6481](https://github.com/Tencent/tdesign-vue-next/pull/6481))

## 🌈 1.18.3 `2026-03-05`

### 🚀 Features

- `Select`: Added support for BigInt type options @Jie-echo ([#6460](https://github.com/Tencent/tdesign-vue-next/pull/6460))

### 🐞 Bug Fixes

- `DatePicker`: Fixed an error where clearing data triggered multiple onChange callbacks when only one option was selected @RSS1102 ([#6451](https://github.com/Tencent/tdesign-vue-next/pull/6451))
- `Drawer`: Fixed an issue with abnormal pop-up styles in push mode @Zn-Dk ([#6446](https://github.com/Tencent/tdesign-vue-next/pull/6446))
- `DrawerPlugin`: Corrected an issue with abnormal opening animations when using `className` @Cat1007 ([#6424](https://github.com/Tencent/tdesign-vue-next/pull/6424))
- `InputNumber`: Fixed an issue where the hover color was incorrect when `disabled` @RylanBot ([common#2402](https://github.com/Tencent/tdesign-common/pull/2402))
- `Progress`: Fixed an issue where the line and plump themes were not compatible with small screen sizes @liweijie0812 ([#6340](https://github.com/Tencent/tdesign-vue-next/pull/6340))
- `Swiper`: Fixed issues where the `navigation.size` configuration was ineffective, and the navigator color was incorrect when `navigation.placement=outside` in both "dot" and "bar" navigation styles @Wesley-0808 ([common#2418](https://github.com/Tencent/tdesign-common/pull/2418))

## 🌈 1.18.2 `2026-02-05`

### 🐞 Bug Fixes

- `DateRangePicker`: Fixed issue in `1.18.1` where `needConfirm` was set to `false`, causing modifications to be reverted. @liweijie0812 ([#6410](https://github.com/Tencent/tdesign-vue-next/pull/6410))

## 🌈 1.18.1 `2026-02-04`

### 🚀 New Features

- `DatePicker`:
  - Added an `onClear` event that gets triggered when the clear button is clicked. @Wesley-0808 ([#6316](https://github.com/Tencent/tdesign-vue-next/pull/6316))
  - The `presets` feature now supports custom rendering for preset scenarios such as specifying exact hours, minutes, and seconds. @uyarn ([#6316](https://github.com/Tencent/tdesign-vue-next/pull/6316))
  - A new `disableTime` API was added to specify times that should be disabled in the date picker. @Wesley-0808 ([#6316](https://github.com/Tencent/tdesign-vue-next/pull/6316))
  - The `range` and `panelActiveDate` APIs were added to define date selection ranges. For details, see the examples provided. @Wesley-0808 ([#6316](https://github.com/Tencent/tdesign-vue-next/pull/6316))
- `DateRangePicker`:
  - The `disabled` API now supports array values, allowing you to disable either the start date or the end date individually. @uyarn ([#6390](https://github.com/Tencent/tdesign-vue-next/pull/6390))
  - The `range` and `panelActiveDate` APIs were added to define date selection ranges. For details, see the examples provided. @Wesley-0808 ([#6316](https://github.com/Tencent/tdesign-vue-next/pull/6316))
- `Icon`: 217 new icons related to artificial intelligence, documentation, logos, and files have been added. @RADWIMPS426 @uyarn ([#6367](https://github.com/Tencent/tdesign-vue-next/pull/6367))
- `Menu`: The menu panel now automatically reverses its orientation when there isn’t enough space. @RSS1102 ([#6392](https://github.com/Tencent/tdesign-vue-next/pull/6392))
- `RangeInput`: The `disabled` property now supports array values, allowing you to disable either the left or right range separately. @RSS1102 ([#5648](https://github.com/Tencent/tdesign-vue-next/pull/5648))

### 🐞 Bug Fixes

- `Cascader`: Fixed an issue where using `useCascaderContext` with the `disabled` parameter didn’t work as expected. @liweijie0812 ([#6332](https://github.com/Tencent/tdesign-vue-next/pull/6332))
- `DateRangePicker`: Fixed an issue where clicking on a preset option wasn’t effective when `needConfirm` was set to `false`. @liweijie0812 ([#6388](https://github.com/Tencent/tdesign-vue-next/pull/6388))
- `Drawer`: Optimized the behavior when the `sizeDraggable` function is enabled. The size of the current drawer wouldn’t update in real time after adjustments. @yrc2333 ([#6328](https://github.com/Tencent/tdesign-vue-next/pull/6328))
- `InputNumber`: Fixed an issue where leading zeros were incorrectly removed when calculating large numbers. @Liumingxun ([common#2394](https://github.com/Tencent/tdesign-common/pull/2394))
- `Menu`: Fixed an issue where Tooltips displayed as slots didn’t disappear when the side navigation menu was closed. @liweijie0812 ([#6341](https://github.com/Tencent/tdesign-vue-next/pull/6341))
- `Table`: Fixed a logical error in the multi-page browsing mode. This issue occurred in version `1.18.0`. @RSS1102 ([#6393](https://github.com/Tencent/tdesign-vue-next/pull/6393))
- `Transfer`: Fixed an issue where the `disabled` property didn’t take effect when used as an array. @RSS1102 ([#5648](https://github.com/Tencent/tdesign-vue-next/pull/5648))

### 📝 Documentation

- `Dialog`: Additional documentation was added regarding the usage of nested pop-ups. @engvuchen ([#5847](https://github.com/Tencent/tdesign-vue-next/pull/5847))

## 🌈 1.18.0 `2026-01-08`

### 🚀 New Features

- `DialogPlugin`: Supports receiving global configurations from the `ConfigProvider` @Wesley-0808 @uyarn @Copilot ([#6212](https://github.com/Tencent/tdesign-vue-next/pull/6212)).
- `DrawerPlugin`: Supports receiving global configurations from the `ConfigProvider` @Wesley-0808 @uyarn @Copilot ([#6212](https://github.com/Tencent/tdesign-vue-next/pull/6212)).
- `Form`: The custom validation method `validator` now includes a `context` callback parameter, which includes `formData` and `name` for use in generative form scenarios based on JSON Schema @uyarn ([#6321](https://github.com/Tencent/tdesign-vue-next/pull/6321)).
- `LoadingPlugin`: Supports receiving global configurations from the `ConfigProvider` @Wesley-0808 @uyarn @Copilot ([#6212](https://github.com/Tencent/tdesign-vue-next/pull/6212)).
- `MessagePlugin`: Supports receiving global configurations from the `ConfigProvider` @Wesley-0808 @uyarn @Copilot ([#6212](https://github.com/Tencent/tdesign-vue-next/pull/6212)).
- `NotificationPlugin`:
  - Added `className` and `style` APIs to allow customizing the notification box class and inline styles @Wesley-0808 ([#6307](https://github.com/Tencent/tdesign-vue-next/pull/6307)).
  - Supports receiving global configurations from the `ConfigProvider` @Wesley-0808 @uyarn @Copilot ([#6212](https://github.com/Tencent/tdesign-vue-next/pull/6212)).
- `TagInput`: Fixed an issue where the scroll bar position became abnormal when adding or removing options in horizontal scroll mode @liweijie0812 @Copilot ([#6213](https://github.com/Tencent/tdesign-vue-next/pull/6213)).
- `Upload`: Added support for file types such as `.ai`, `.ps`, and `.eps` @uyarn ([common#2374](https://github.com/Tencent/tdesign-common/pull/2374)) ([#6324](https://github.com/Tencent/tdesign-vue-next/pull/6324)).
- `Calendar`: The `range` API now allows setting either the start or end range separately @shumuuu ([#6211](https://github.com/Tencent/tdesign-vue-next/pull/6211)).

### 🐞 Bug Fixes

- `Cascader`: Fixed an issue where clicking the expand icon in the Safari had no effect @liweijie0812 ([#6312](https://github.com/Tencent/tdesign-vue-next/pull/6312)).
- `EnhancedTable`: Fixed an issue where the table header would not be selected when a row was selected and then collapsed @Copilot ([#6208](https://github.com/Tencent/tdesign-vue-next/pull/6208)).
- `Image`: Fixed an issue with the font size in the loading and error states @Nero978 @RADWIMPS426. ([common#2383](https://github.com/Tencent/tdesign-common/pull/2383))
- `ImageViewer`:
  - Fixed an issue where the component could not be used in scenarios where no trigger configuration was provided @uyarn ([#6302](https://github.com/Tencent/tdesign-vue-next/pull/6302)).
  - Fixed an issue where it was not possible to use slots to customize the preview title @betavs ([#6277](https://github.com/Tencent/tdesign-vue-next/pull/6277)).
  - Optimized the behavior when `close-on-overlay` was enabled, so that the additional blank space that appeared after the image was reduced would not prevent the preview from closing properly @QuentinHsu ([#6235](https://github.com/Tencent/tdesign-vue-next/pull/6235)).
  - Corrected the default `zIndex` value to 3000 @liweijie0812 ([#6128](https://github.com/Tencent/tdesign-vue-next/pull/6128)).
- `List`: Fixed issues with the default margin of `ListItem` elements and the extra bottom separator line @Nero978 @liweijie0812 ([common#2386](https://github.com/Tencent/tdesign-common/pull/2386)) ([common#2382](https://github.com/Tencent/tdesign-common/pull/2382)) ([#6324](https://github.com/Tencent/tdesign-vue-next/pull/6324)).
- `Menu`: Fixed an issue where clicking the expand icon in the Safari had no effect @liweijie0812 ([#6312](https://github.com/Tencent/tdesign-vue-next/pull/6312)).
- `Select`: Fixed an issue where clicking the expand icon in the Safari had no effect @liweijie0812 ([#6312](https://github.com/Tencent/tdesign-vue-next/pull/6312)).
- `Slider`: Fixed an issue where the component's responsiveness would fail when the `v-model` was used to modify individual elements of an array @RSS1102 ([#6313](https://github.com/Tencent/tdesign-vue-next/pull/6313)).
- `Swiper`: Fixed an issue with unstable width calculations when the `type='card'` option was used @RylanBot ([#6185](https://github.com/Tencent/tdesign-vue-next/pull/6185)).
- `Table`: Fixed an issue where the callback event was not triggered when the column configuration popup was opened @tuzixiangs ([#6174](https://github.com/Tencent/tdesign-vue-next/pull/6174)).
- `Tabs`: Fixed an issue where the scroll state would not be cleared when the width became sufficient to display all tabs @wesley-0808 @Copilot ([#6293](https://github.com/Tencent/tdesign-vue-next/pull/6293)).
- `Textarea`: Fixed an issue where it was not possible to directly set the height of a `Textarea` element using the `height` property @engvuchen ([#6040](https://github.com/Tencent/tdesign-vue-next/pull/6040)).
- `Tooltip`: Fixed an issue where the `Tooltip` function did not work correctly when used with a `Textarea` element that contained no content @engvuchen ([#6040](https://github.com/Tencent/tdesign-vue-next/pull/6040)).
- `TreeSelect`: Fixed an issue where clicking the expand icon in the Safari had no effect @liweijie0812 ([#6312](https://github.com/Tencent/tdesign-vue-next/pull/6312)).
- `HeadMenu`: Fixed a console warning that occurred when `MenuItem` elements were dynamically rendered using JSX @Copilot ([#6221](https://github.com/Tencent/tdesign-vue-next/pull/6221)).
- `Popup`: Fixed an issue where the `onScrollToBottom` event would not be triggered after the page size was changed @Copilot ([#6205](https://github.com/Tencent/tdesign-vue-next/pull/6205)).
- `Table`:
  - Fixed an issue where the `activeRowList` array was not cleared correctly when a row's highlighting was removed in single-selection mode @Copilot ([#6222](https://github.com/Tencent/tdesign-vue-next/pull/6222)).
  - The component instance method `clearValidateData` was updated to clear validation error results from editable cells @RSS1102 ([#6186](https://github.com/Tencent/tdesign-vue-next/pull/6186)).
- `TreeSelect`: Fixed an issue where the `label` slot did not function as expected @RSS1102 ([#6294](https://github.com/Tencent/tdesign-vue-next/pull/6294)).
- `Upload`: Fixed an issue where clicking the custom upload button defined in version `1.17.4` had no effect if the click event was not defined @Wesley-0808 ([#6280](https://github.com/Tencent/tdesign-vue-next/pull/6280)).

## 🌈 1.17.7 `2025-12-18`

### 🚀 Features

- `ImageViewer`:
  - Optimize the format processing and compression ratio when downloading cross-domain images @RylanBot ([common#2311](https://github.com/Tencent/tdesign-common/pull/2311)) ([#6270](https://github.com/Tencent/tdesign-vue-next/pull/6270))
  - Support direct downloading of same-domain images to avoid problems such as volume increase and animation failure caused by secondary conversion @RylanBot ([common#2311](https://github.com/Tencent/tdesign-common/pull/2311)) ([#6270](https://github.com/Tencent/tdesign-vue-next/pull/6270))
- Support the .dark class name to enable more flexible dark mode switching. @liweijie0812 ([common#2355](https://github.com/Tencent/tdesign-common/pull/2355))

### 🐞 Bug Fixes

- `Avatar`: Fixed the inconsistency between the style and the design draft@liweijie0812 ([common#2364](https://github.com/Tencent/tdesign-common/pull/2364)) ([#6270](https://github.com/Tencent/tdesign-vue-next/pull/6270))
- `DatePicker`: Fixed the issue of missing styles after bundling when using on-demand component imports and enabling the time picker panel. @uyarn ([#6257](https://github.com/Tencent/tdesign-vue-next/pull/6257))- `DateRangePicker`: Fixed a bug where secondary selection will blank data when used in a form and carrying the `default-time` parameter @RSS1102 ([#6268](https://github.com/Tencent/tdesign-vue-next/pull/6268))
- `Dropdown`: Fixed the issue where the editor prompt is missing the `TDropdownMenu` type declaration @RSS1102 ([#6238](https://github.com/Tencent/tdesign-vue-next/pull/6238))
- `Menu`: Fixed issues with default margins and icon sizes for menu options @liweijie0812 ([common#2369](https://github.com/Tencent/tdesign-common/pull/2369)) ([#6270](https://github.com/Tencent/tdesign-vue-next/pull/6270))
- `Tree`: Fixed the problem where the highlight style of the selected text is hidden when the child node is a custom Input element. @RylanBot ([common#2370](https://github.com/Tencent/tdesign-common/pull/2370)) ([#6270](https://github.com/Tencent/tdesign-vue-next/pull/6270))
- `Popconfirm`: Fixed the error reported by `getComputedStyle` when quickly clicking the default button @Copilot ([#6224](https://github.com/Tencent/tdesign-vue-next/pull/6224)))

### 📈 Performance

- Remove redundant content from the product @liweijie0812 ([#6269](https://github.com/Tencent/tdesign-vue-next/pull/6269))

## 🌈 1.17.6 `2025-12-01`

### 🐞 Bug Fixes

- `DatePicker`: Fixed the issue of incorrect month synchronization on the right panel of the date range selector after version 1.16.0 @liweijie0812@Copilot ([#6204](https://github.com/Tencent/tdesign-vue-next/pull/6204))

## 🌈 1.17.5 `2025-11-28`

### 🐞 Bug Fixes

- `Tree`: Fixed the problem where the filtering node was accidentally disabled @RylanBot ([common#2345](https://github.com/Tencent/tdesign-common/pull/2345)) ([#6196](https://github.com/Tencent/tdesign-vue-next/pull/6196))

## 🌈 1.17.4 `2025-11-28`

### 🚀 Features

- `Table`: Optimize the display effect when the content of the Table changes after paging. The pager will be anchored in the current viewport @RSS1102 ([#6172](https://github.com/Tencent/tdesign-vue-next/pull/6172))

### 🐞 Bug Fixes

- `Calendar`: Optimize the handling of props events in the transparent transmission component and fix the problem that the callback function of transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
- `DatePicker`: Optimize the interaction problem of the date range selector to avoid the problem of having to repeat the operation multiple times after selecting the end date first @mikasayw ([#6143](https://github.com/Tencent/tdesign-vue-next/pull/6143))
- `Description`: Fixed the spacing problem of `itemLayout` vertically arranged in borderless mode @mikasayw ([#6156](https://github.com/Tencent/tdesign-vue-next/pull/6156))
- `Input`:
  - Fixed an issue where input and upper-level select components fail to render auto-width for the first time in safari @Cat1007 ([common#2336](https://github.com/Tencent/tdesign-common/pull/2336)) ([#6188](https://github.com/Tencent/tdesign-vue-next/pull/6188))
  - Optimize the handling of props events in the transparent transmission component, and fix the problem that the callback function for transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
- `SelectInput`: Optimize the handling of props events in the transparent transmission component and fix the problem that the callback function of transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
- `Slider`: Fixed an error in precision calculation during initialization @RylanBot ([#6183](https://github.com/Tencent/tdesign-vue-next/pull/6183)))
- `Table`:
  - Optimize the handling of props events in the transparent transmission component, and fix the problem that the callback function for transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
  - Fixed the issue where editable cells are not correctly displayed in the validateData callback under `keepEditMode` @uyarn ([#5490](https://github.com/Tencent/tdesign-vue-next/pull/5490))
- `TagInput`: Optimize the handling of props events in transparent transmission components and fix the problem that the callback function of transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
- `TreeSelect`: Optimize the handling of props events in the transparent transmission component and fix the problem that the callback function for transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
- `Upload`:
  - Optimize the handling of props events in the transparent transmission component and fix the problem that the callback function of the transparent transmission cannot be triggered @Wesley-0808 ([#6157](https://github.com/Tencent/tdesign-vue-next/pull/6157))
  - Fixed an issue where file array uploads are not supported.​ @GATING ([#6169](https://github.com/Tencent/tdesign-vue-next/pull/6169))
- `Table`: Fixed the problem that manual changes to the `current` attribute in paging controlled mode do not trigger `onPageChange` @RSS1102 ([#6163](https://github.com/Tencent/tdesign-vue-next/pull/6163))

### 📝 Documentation

- `Calendar`: Supplementary usage example of the `range` parameter @shumuuu ([#6148](https://github.com/Tencent/tdesign-vue-next/pull/6148))

## 🌈 1.17.3 `2025-11-14`

### 🚀 Features

- `DatePicker`: The configuration of `defaultTime` is also applied when `enableTimePicker` is not configured, which affects the return value of `valueType` as `time-stamp` and the callback parameter of `onChange` ⚠️ @RSS1102 @uyarn ([#6140](https://github.com/Tencent/tdesign-vue-next/pull/6140))
- `Divider`: Support `size` API to control the spacing size @liweijie0812 ([#6094](https://github.com/Tencent/tdesign-vue-next/pull/6094))
- `Guide`: Supports automatic adjustment of the display effect of the boot component when adjusting the window size @yrc2333 ([#6133](https://github.com/Tencent/tdesign-vue-next/pull/6133)))
- `Form`: Form verification `pattern` supports string type @liweijie0812 ([#6134](https://github.com/Tencent/tdesign-vue-next/pull/6134))
- `Form`: Add `success` verification type support in `setValidateMessage` @RSS1102 ([#6147](https://github.com/Tencent/tdesign-vue-next/pull/6147))

### 🐞 Bug Fixes

- `Popup`: Fix abnormal problem in SSR scenarios @uyarn ([#6124](https://github.com/Tencent/tdesign-vue-next/pull/6124))
- `Table`: Fix the problem that the current page cannot be customized when the pageSize changes @RSS1102 ([#6127](https://github.com/Tencent/tdesign-vue-next/pull/6127))
- `Tabs`: Fix the issue where turning on `destroyOnHide` to remove tags will cause subsequent TabItem status to be abnormal @yrc2333 ([#6137](https://github.com/Tencent/tdesign-vue-next/pull/6137))
- `Empty`: Fix invalid multi-language dynamic switching response @liweijie0812 ([#6126](https://github.com/Tencent/tdesign-vue-next/pull/6126))
- `Menu`: Fix the problem that the submenu is not folded correctly after the parent menu is closed when the menu is quickly operated @RSS1102 ([#6121](https://github.com/Tencent/tdesign-vue-next/pull/6121)))

## 🌈 1.17.2 `2025-10-30`

### 🚀 Features

- `Affix`: Added support for `content`API, consistent with other components @ImaginingMaker @zhangpaopao0609 ([#5981](https://github.com/Tencent/tdesign-vue-next/pull/5981))
- `Cascader`:
  - Support the use of `filterable` with `checkStrictly` and `valueMode = parentFirst` to display the effect of non-leaf nodes @uyarn ([#6102](https://github.com/Tencent/tdesign-vue-next/pull/6102))
  - 'option' adds 'onChange' and 'onExpand' methods, which are used to customize the trigger logic of clicking a node when customizing nodes in multi-selection scenarios. For specific use, please refer to the reference example of custom drop-down options @uyarn ([#6102](https://github.com/Tencent/tdesign-vue-next/pull/6102))
- `Popup`: Added `getPopper()` method, which will return a popper instance for scenarios where dynamic operations are based on popper @RSS1102 ([#6096](https://github.com/Tencent/tdesign-vue-next/pull/6096))

### 🐞 Bug Fixes

- `AutoComplete`: Fixed the issue where the option pop-up window cannot be opened again when deleting the content of the input box after selecting with the keyboard @SaberA1ter ([#6059](https://github.com/Tencent/tdesign-vue-next/pull/6059))
- `Cascader`:
  - Fixed the problem that multiple selection custom nodes cannot be expanded and processed @uyarn ([#6102](https://github.com/Tencent/tdesign-vue-next/pull/6102))
  - Fix the problem with invalid `reserveKeyword` API @uyarn ([#6102](https://github.com/Tencent/tdesign-vue-next/pull/6102))
- `DatePicker`: Fixed a problem in the content area at the bottom of the panel that still exists when it is not needed @huguangju ([#6055](https://github.com/Tencent/tdesign-vue-next/pull/6055))
- `DateRangePicker`: Fixed the problem of clicking the Close button reporting an error in the global replacement icon scenario ([#6108](https://github.com/Tencent/tdesign-vue-next/pull/6108))
- `Form`: Fixed error in English translation of error messages `max` and `min` @liweijie0812 ([#6082](https://github.com/Tencent/tdesign-vue-next/pull/6082))
- `ImageViewer`:
  - Fixed the problem where `zIndex` is too large and the tooltips of the toolbar will be blocked @liweijie0812 ([#6107](https://github.com/Tencent/tdesign-vue-next/pull/6107))
  - Fixed the problem that when previewing a picture, it lost focus after right-clicking, and the preview picture would follow the mouse movement @mikasayw ([#6098](https://github.com/Tencent/tdesign-vue-next/pull/6098))
- `MessagePlugin`: Fix the invalid `className` parameter @Wesley-0808 ([#6097](https://github.com/Tencent/tdesign-vue-next/pull/6097))
- `NotificationPlugin`: Optimization `offset` does not take effect on container layer @liweijie0812 ([#6087](https://github.com/Tencent/tdesign-vue-next/pull/6087))
- `Rate`: Fixed the issue where the `color` attribute does not support responsiveness @mikasayw ([#6072](https://github.com/Tencent/tdesign-vue-next/pull/6072))
- `Table`: Fix alarm problem on the console @mikasayw ([#6070](https://github.com/Tencent/tdesign-vue-next/pull/6070))
- `Menu`: Fix the residual state of the sub-menu when the parent menu is closed @RSS1102 ([#6086](https://github.com/Tencent/tdesign-vue-next/pull/6086)))
- `Table`: Make sure to use `defaultPageSize` when `pageSize` is not provided @RSS1102 ([#6101](https://github.com/Tencent/tdesign-vue-next/pull/6101))

### 📝 Documentation

- `ImageViewer`: Problem with the optimization example page operation bar blocked by the theme generator @liweijie0812 ([#6107](https://github.com/Tencent/tdesign-vue-next/pull/6107))

## 🌈 1.17.1 `2025-10-09`

### 🐞 Bug Fixes

- `Descriptions`: Fix margin issue in borderless mode @liweijie0812 ([#6043](https://github.com/Tencent/tdesign-vue-next/pull/6043))
- `Watermark`: Fix build error in SSR scenario for version `1.17.0` @Wesley-0808 ([#6047](https://github.com/Tencent/tdesign-vue-next/pull/6047))
- `Calendar`: Fix the issue where month options after the end month were not properly disabled when the calendar range value is set within the same year @shumuuu ([#6045](https://github.com/Tencent/tdesign-vue-next/pull/6045))

## 🌈 1.17.0 `2025-09-25`

### 🚀 Features

- `Watermark`: Add `layout` API to support generating watermarks with different layouts @Wesley-0808 ([#5991](https://github.com/Tencent/tdesign-vue-next/pull/5991))
- `Icon`:
  - `tdesign-icons-vue-next` released version `0.4.x`, adding `align-bottom`, `no-result`, `no-result-filled`, `tree-list`, `wifi-no`, `wifi-no-filled`, `logo-stackblitz-filled`, `logo-stackblitz`, `logo-wecom-filled` icons; removed `video-camera-3`, `video-camera-3-filled`, `list` icons, please note this change if you previously depended on the removed icons when upgrading ⚠️ @uyarn ([#5968](https://github.com/Tencent/tdesign-vue-next/pull/5968))
  - Icon resources used in on-demand loading now support variable stroke width functionality, configured via `strokeWidth` property, please refer to documentation and examples for specific usage @uyarn ([#5968](https://github.com/Tencent/tdesign-vue-next/pull/5968))
  - Icon resources used in on-demand loading now support multi-color fill functionality, configured via `strokeColor` and `fillColor` properties, please refer to documentation and examples for specific usage @uyarn ([#5968](https://github.com/Tencent/tdesign-vue-next/pull/5968))
- `ImageViewer`: Add default trigger rendering, which defaults to using the current image as the default trigger, reducing component usage difficulty, please refer to related example changes @EthanShen10086 ([#5935](https://github.com/Tencent/tdesign-vue-next/pull/5935))
- `Notification`: Add `onClose` event for handling callback scenarios related to calling `NotifyPlugin.close()` @baozjj ([#5958](https://github.com/Tencent/tdesign-vue-next/pull/5958))
- `Tabs`: When dragging to a `draggable = false` area, the droppable state will not be displayed @RSS1102 ([#5990](https://github.com/Tencent/tdesign-vue-next/pull/5990))

### 🐞 Bug Fixes

- `Form`: Fix the issue where validation rules incorrectly trigger on multi-level name corresponding FormItems @uyarn ([#6022](https://github.com/Tencent/tdesign-vue-next/pull/6022))
- `ImageViewer`: Add image index parameter to trigger method, please refer to examples for specific usage @betavs ([#6016](https://github.com/Tencent/tdesign-vue-next/pull/6016))
- `Notification`: Fix the issue where calling `NotifyPlugin.close()` incorrectly triggers `onCloseBtnClick` callback @baozjj ([#5958](https://github.com/Tencent/tdesign-vue-next/pull/5958))
- `QRCode`: Fix the issue where component cannot render when initial value is empty @Wesley-0808 ([#5982](https://github.com/Tencent/tdesign-vue-next/pull/5982))
- `Skeleton`: Fix incorrect behavior of extra rendering `theme` default configuration when using `rowCol` @uyarn ([#6009](https://github.com/Tencent/tdesign-vue-next/pull/6009))
- `Textarea`: Fix the issue where setting `autosize` does not fully auto-expand height when content is too long, resulting in a scrollbar @engvuchen ([#6019](https://github.com/Tencent/tdesign-vue-next/pull/6019))
- `Tree`: Fix the issue where custom icons are all set to open state, causing incorrect icon colors @RylanBot ([#5993](https://github.com/Tencent/tdesign-vue-next/pull/5993))
- `TreeSelect`:
  - Fix the issue where prefix icons of expanded state nodes are not displayed properly in filter scenarios @uyarn ([#6025](https://github.com/Tencent/tdesign-vue-next/pull/6025))
  - Fix the issue where expanded state triggers unnecessary updates after selecting nodes @uyarn ([#6025](https://github.com/Tencent/tdesign-vue-next/pull/6025))
- `Typography`:
  - Fix the issue where custom copy content is invalid @Wesley-0808 ([#5977](https://github.com/Tencent/tdesign-vue-next/pull/5977))
  - Fix the issue where defined `mark` color is incorrectly applied to text color @Wesley-0808 ([#5705](https://github.com/Tencent/tdesign-vue-next/pull/5705))
- `Watermark`: Fix the issue where when a multi-line image-text watermark image is configured with grayscale, the entire canvas content also becomes grayscale @Wesley-0808 ([#5991](https://github.com/Tencent/tdesign-vue-next/pull/5991))
- `FakeArrow`: Fix the issue with incorrect `overlayStyle` type definition @haozang54-source ([#5971](https://github.com/Tencent/tdesign-vue-next/pull/5971))

## 🌈 1.16.1 `2025-09-01`

### 🐞 Bug Fixes

- `Tabs`: Fix console error when removing options after adding `TabPanel` onRemove event in version `1.16.0` @uyarn ([#5955](https://github.com/Tencent/tdesign-vue-next/pull/5955))

## 🌈 1.16.0 `2025-08-28`

### 🚀 Features

- Add `--td-text-color-watermark` variable for scenarios requiring transparency such as watermarks @uyarn ([#5932](https://github.com/Tencent/tdesign-vue-next/pull/5932))
- `Skeleton`: Fix the issue where `theme` default value does not match documentation description, `paragraph` effect needs to be manually set after upgrade `theme` ⚠️ @liweijie0812 ([#5872](https://github.com/Tencent/tdesign-vue-next/pull/5872))
- `TabPanel`: Add `remove` event to facilitate independent Panel handling of related logic after removal @RSS1102 ([#5853](https://github.com/Tencent/tdesign-vue-next/pull/5853))
- `Table`: Add feature to reset scrollbar to top after switching pagination @RSS1102 ([#5885](https://github.com/Tencent/tdesign-vue-next/pull/5885))
- `Tabs`: Move remove event from delete icon to outer container to ensure icon replacement functionality works properly, please note this change if you override delete icon style ⚠️ @RSS1102 ([#5853](https://github.com/Tencent/tdesign-vue-next/pull/5853))

### 🐞 Bug Fixes

- `DateRangePicker`:
  - Fix abnormal `disableTime` functionality issue @uyarn ([#5940](https://github.com/Tencent/tdesign-vue-next/pull/5940))
  - Fix the issue where `disableDate` function usage return parameter callback does not match documentation, please note this change if you previously based on incorrect parameters ⚠️ @uyarn ([#5940](https://github.com/Tencent/tdesign-vue-next/pull/5940))
- `Select`: Fix warning issue with `tips` API slot usage @Kalinrun ([#5910](https://github.com/Tencent/tdesign-vue-next/pull/5910))
- `Skeleton`: Fix skeleton animation `animation-delay` property default value issue @anlyyao ([common#2248](https://github.com/Tencent/tdesign-common/pull/2248))
- `Transfer`: Fix the issue where passing function array to `operation` renders incorrectly @RSS1102 ([#5794](https://github.com/Tencent/tdesign-vue-next/pull/5794))
- `Tree`: Fix abnormality where tree node `draggable` still takes effect in disabled state @RylanBot ([#5914](https://github.com/Tencent/tdesign-vue-next/pull/5914))
- `Watermark`: Fix watermark component issues with content coverage due to opacity and usage in SSR scenarios @uyarn ([#5932](https://github.com/Tencent/tdesign-vue-next/pull/5932))

## 🌈 1.15.5 `2025-08-18`

### 🐞 Bug Fixes

- `DatePicker`: Fix incorrect year in date range selection panel in version `1.15.3` @uyarn ([#5901](https://github.com/Tencent/tdesign-vue-next/pull/5901))
- `InputNumber`: Fix abnormal display issue after version `1.15.3` when setting `allowInputOverLimit` to false without setting minimum value @YuShengHou ([#5898](https://github.com/Tencent/tdesign-vue-next/pull/5898))

## 🌈 1.15.4 `2025-08-15`

### 🐞 Bug Fixes

- `Textarea`: Fix the issue where `allowInputOverMax` does not take effect under `maxcharacter` configuration @RSS1102 ([#5888](https://github.com/Tencent/tdesign-vue-next/pull/5888))

## 🌈 1.15.3 `2025-08-14`

### 🚀 Features

- `Card`: Add `headerClassName`, `headerStyle`, `bodyClassName`, `bodyStyle`, `footerClassName`, `footerStyle` for customizing styles of each part of the card component @An0510 ([#5867](https://github.com/Tencent/tdesign-vue-next/pull/5867))
- `InputNumber`: When value is undefined or null and `allowInputOverLimit` is false, it needs to be reset to minimum value @dhj-l ([#5881](https://github.com/Tencent/tdesign-vue-next/pull/5881))

### 🐞 Bug Fixes

- `Cascader`: Fix abnormal display defect when mouse moves into dropdown panel in filterable scenario @byrdkm17 ([#5866](https://github.com/Tencent/tdesign-vue-next/pull/5866))
- `ColorPicker`: Fix the issue where `popupProps.onVisibleChange` callback function does not execute @RylanBot ([#5839](https://github.com/Tencent/tdesign-vue-next/pull/5839))
- `DatePicker`: Optimize panel content display effect after selecting the same panel year in year selection mode @uyarn ([#5882](https://github.com/Tencent/tdesign-vue-next/pull/5882))
- `Input`: Fix the issue where Enter key triggers `onEnter` event when Chinese input method is active @dhj-l ([#5862](https://github.com/Tencent/tdesign-vue-next/pull/5862))
- `QRCode`: Fix the issue where QR code does not refresh when `value` changes with `type='svg'` @RSS1102 ([#5864](https://github.com/Tencent/tdesign-vue-next/pull/5864))
- `Select`: Fix console warning about `size` property in version `1.15.2` @RSS1102 ([#5844](https://github.com/Tencent/tdesign-vue-next/pull/5844))
- `SelectInput`: Fix component flickering issue when deleting tags @novlan1 ([#5868](https://github.com/Tencent/tdesign-vue-next/pull/5868))
- `Typography`: Fix the issue where Title component cannot use `class` @Wesley-0808 ([#5842](https://github.com/Tencent/tdesign-vue-next/pull/5842))
- `Checkbox`: Fix the issue where `onClick` event triggers twice after clicking @RSS1102 ([#5825](https://github.com/Tencent/tdesign-vue-next/pull/5825))

### 📈 Performance

- `Statistic`: Change `color` property type to string to support any color value supported by [CSS color](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value) @RSS1102 ([#5843](https://github.com/Tencent/tdesign-vue-next/pull/5843))

### 📝 Documentation

- `Table`: Improve `scrollToElement` function parameter description @YuShengHou ([#5870](https://github.com/Tencent/tdesign-vue-next/pull/5870))

## 🌈 1.15.2 `2025-07-31`

### 🚀 Features

- `DateRangePicker`: Support `needConfirm` API @uyarn ([#5795](https://github.com/Tencent/tdesign-vue-next/pull/5795))

### 🐞 Bug Fixes

- `ColorPicker`:
  - Fix abnormal functionality issue when setting `swatch-colors` value to `null` @betavs ([#5793](https://github.com/Tencent/tdesign-vue-next/pull/5793))
  - Reduce multiple conversions of colors across color spaces to reduce errors @RylanBot ([#5814](https://github.com/Tencent/tdesign-vue-next/pull/5814))
- `Menu`: Fix the issue where top menu cannot highlight properly when subcomponents exist with multiple layers of encapsulation in `expandType=popup` mode @uyarn ([#5821](https://github.com/Tencent/tdesign-vue-next/pull/5821))
- `PopConfirm`: Fix the issue where popup does not close when clicking outside area when initial `visible` is true @RSS1102 ([#5790](https://github.com/Tencent/tdesign-vue-next/pull/5790))
- `Popup`: Fix the issue where popup does not close when clicking outside area when initial `visible` is true @RSS1102 ([#5790](https://github.com/Tencent/tdesign-vue-next/pull/5790))
- `Select`: Fix error where multiple selection options can still be deleted when Form is set to disabled or readonly @An0510 ([#5775](https://github.com/Tencent/tdesign-vue-next/pull/5775))
- `DatePicker`: Fix the issue where highlight still shows when switching years in single week mode @baozjj ([#5812](https://github.com/Tencent/tdesign-vue-next/pull/5812))
- `Descriptions`: Fix abnormal left and right padding issue in borderless mode @liweijie0812 ([common#2219](https://github.com/Tencent/tdesign-common/pull/2219))
- `Select`: Incorrectly deleting non-existent tags in options @RSS1102 ([#5781](https://github.com/Tencent/tdesign-vue-next/pull/5781))
- `Table`:
  - Fix the issue where pressing `A` key triggers select all in non-multiple selection mode @liweijie0812 ([#5809](https://github.com/Tencent/tdesign-vue-next/pull/5809))
  - Fix the issue where column border line causes column name content to move when `resizable` is enabled @QuentinHsu ([common#2224](https://github.com/Tencent/tdesign-common/pull/2224))
- `Watermark`: Fix the issue where text watermark content is not clearly displayed in dark mode @liweijie0812 ([#5782](https://github.com/Tencent/tdesign-vue-next/pull/5782))

## 🌈 1.15.1 `2025-07-18`

### 🚀 Features

- `QRCode`: Add editor code hints @liweijie0812 ([#5758](https://github.com/Tencent/tdesign-vue-next/pull/5758))

## 🌈 1.15.0 `2025-07-17`

### 🚀 Features

- `QRCode`: Add `QRCode` QR code component, import on-demand through `unplugin` plugin, install `@tdesign-vue-next/auto-import-resolver`, change import `TDesignResolver` to `import { TDesignResolver } from '@tdesign-vue-next/auto-import-resolver';` @Wesley-0808 ([#5719](https://github.com/Tencent/tdesign-vue-next/pull/5719))

- `Variables`: `--td-font-size-title-large` adjusted from `20px` to `18px`, add `--td-font-size-title-extraLarge` variable with value `20px`, please note this change if you previously used this variable ⚠️ @uyarn ([#5752](https://github.com/Tencent/tdesign-vue-next/pull/5752))
- `SelectInput`: Support using input functionality in single selection mode in conjunction with custom display content `valueDisplay`, this functionality is also supported by components such as `Select`, `TreeSelect`, `Cascader`; this functionality may affect scenarios using `valueDisplay` in single selection mode, please note this change when upgrading ⚠️ @uyarn ([#5751](https://github.com/Tencent/tdesign-vue-next/pull/5751))
- `Helper`: Fix the issue of missing `SwiperItem` type and related hints in code hints, while updating component API related information @liweijie0812 ([#5722](https://github.com/Tencent/tdesign-vue-next/pull/5722))
- `Locale`: Support proper display of singular/plural scenarios in English version of built-in multi-language @YunYouJun ([#5680](https://github.com/Tencent/tdesign-vue-next/pull/5680))
- `PaginationMini`: Optimize prompt text display @baozjj ([#5670](https://github.com/Tencent/tdesign-vue-next/pull/5670))
- `Upload`: Add `trigger` API for upload image style to customize content that triggers upload @D-xuanmo ([#5678](https://github.com/Tencent/tdesign-vue-next/pull/5678))

### 🐞 Bug Fixes

- `Cascader`: Optimize the issue where clicking on part of non-leaf node options incorrectly triggers selection @uyarn ([#5748](https://github.com/Tencent/tdesign-vue-next/pull/5748))
- `Checkbox`: Fix functionality issue of select all in readonly or disabled options that are already selected @uyarn ([#5749](https://github.com/Tencent/tdesign-vue-next/pull/5749))
- `DatePicker`: Handle abnormal tag deletion in week and quarter modes in multiple selection scenarios @betavs ([#5732](https://github.com/Tencent/tdesign-vue-next/pull/5732))
- `DateRangePickerPanel`: Fix the issue where `onCellClick` returns incorrect value when initially empty @Kyle-Alpha ([#5681](https://github.com/Tencent/tdesign-vue-next/pull/5681))
- `DrawerPlugin`: Fix return value type @Cat1007 ([#5679](https://github.com/Tencent/tdesign-vue-next/pull/5679))
- `Input`: Optimize the issue where `prefixIcon` does not follow changes in different sizes @uyarn ([#5752](https://github.com/Tencent/tdesign-vue-next/pull/5752))
- `InputAdornment`: Fix the issue where passing through native properties is invalid @cfool ([#5726](https://github.com/Tencent/tdesign-vue-next/pull/5726))
- `Loading`: Fix the issue of incorrect icon position in WeChat on `iPadOS` @Nero978 ([#5717](https://github.com/Tencent/tdesign-vue-next/pull/5717))
- `Upload`: Enhance support for `.jpg` file type @QuentinHsu ([#5754](https://github.com/Tencent/tdesign-vue-next/pull/5754))

## 🌈 1.14.2 `2025-06-30`

### 🐞 Bug Fixes

- `Alert`: Optimize the issue where unfiltered comment nodes lead to misjudgment of collapse button after enabling `max-line` @baozjj ([#5650](https://github.com/Tencent/tdesign-vue-next/pull/5650))
- `Button`: Fix the issue where `form` property does not take effect @uyarn ([#5676](https://github.com/Tencent/tdesign-vue-next/pull/5676))
- `Message`: Fix the issue where message instance is repeatedly created due to createVNode replacing createApp after `1.14.0`, causing `closeAll` functionality abnormality @baozjj ([#5669](https://github.com/Tencent/tdesign-vue-next/pull/5669))

### 📝 Documentation

- `Theme Generator`: Fix the issue where site box-shadow display is abnormal in dark mode due to theme generator influence @liweijie0812

## 🌈 1.14.1 `2025-06-27`

### 🐞 Bug Fixes

- `Select`:
  - Fix abnormal placeholder display issue when current selected items do not exist in options in multiple selection remote search scenario @uyarn ([#5660](https://github.com/Tencent/tdesign-vue-next/pull/5660))
  - Fix abnormal delete option functionality issue when current selected items do not exist in options in multiple selection remote search scenario @uyarn ([#5660](https://github.com/Tencent/tdesign-vue-next/pull/5660))

## 🌈 1.14.0 `2025-06-26`

### 🚀 Features

- `Alert`: Add `closeBtn` API to be consistent with other components, `close` will be deprecated in future versions, please adjust to use `closeBtn` as soon as possible @ngyyuusora ([#5621](https://github.com/Tencent/tdesign-vue-next/pull/5621))
- `DialogPlugin`: Add support for appContext binding and passing, for supporting scenarios using router or global directives in plugin scenarios @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `DrawerPlugin`: Add support for appContext binding and passing, for supporting scenarios using router or global directives in plugin scenarios @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `LoadingPlugin`: Add support for appContext binding and passing, for supporting scenarios using router or global directives in plugin scenarios @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `MessagePlugin`: Add support for appContext binding and passing, for supporting scenarios using router or global directives in plugin scenarios @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `NotificationPlugin`: Add support for appContext binding and passing, for supporting scenarios using router or global directives in plugin scenarios @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `Popup`: Optimize the issue where floating layer arrow does not follow floating layer offset when space is insufficient, resulting in inaccurate arrow position @Cat1007 ([#5038](https://github.com/Tencent/tdesign-vue-next/pull/5038))
- `Select`: In remote search scenarios, support directly using `valueType=value` scenario to retain selected option data for display, please refer to example code for details @RSS1102 ([#5638](https://github.com/Tencent/tdesign-vue-next/pull/5638))
- `Tree`:
  - Add hover prompt for each node in multiple selection scenario, consistent with single selection scenario @RSS1102 ([#5632](https://github.com/Tencent/tdesign-vue-next/pull/5632))
  - Fix the issue where clicking the expand button of an option incorrectly triggers `onClick` event, please note this change if you previously implemented related functionality based on this abnormal logic ⚠️ @Soya-xy ([#5512](https://github.com/Tencent/tdesign-vue-next/pull/5512))

### 🐞 Bug Fixes

- `Cascader`: Fix the issue where component reports error internally when `valueType="full"` and value is undefined @liweijie0812 ([#5581](https://github.com/Tencent/tdesign-vue-next/pull/5581))
- `ColorPicker`: Fix incorrect positioning issue when clicking slider to add color point in gradient mode @betavs ([#5565](https://github.com/Tencent/tdesign-vue-next/pull/5565))
- `DialogPlugin`: Fix abnormal behavior of plugin usage `destroyOnClose` @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `DrawerPlugin`: Fix abnormal behavior of plugin usage `destroyOnClose` @Cat1007 ([#5559](https://github.com/Tencent/tdesign-vue-next/pull/5559))
- `Form`: Fix the issue where `id` property does not take effect @zhangpaopao0609 ([#5640](https://github.com/Tencent/tdesign-vue-next/pull/5640))
- `Popup`: Fix the abnormality where `triggerElement` cannot be used normally for element selectors when it is a string type @uyarn ([#5651](https://github.com/Tencent/tdesign-vue-next/pull/5651))
- `Select`: Add `selectInputProps` to pass through multiple selection properties to `valueDisplay` @RSS1102 ([#5594](https://github.com/Tencent/tdesign-vue-next/pull/5594))
- `Textarea`: Optimize scrollbar style issue @RSS1102 ([#5647](https://github.com/Tencent/tdesign-vue-next/pull/5647))
- `TimeRangePicker`: Fix the issue where clicking panel confirm button does not reset invalid format input @QuentinHsu ([#5622](https://github.com/Tencent/tdesign-vue-next/pull/5622))

### 📝 Documentation

- `Alert`: Optimize Alert demo interaction, display "Show Alert" button after closing to restore display @baozjj ([#5646](https://github.com/Tencent/tdesign-vue-next/pull/5646))

## 🌈 1.13.2 `2025-06-04`

### 🐞 Bug Fixes

- `ColorPicker`: Fix the issue where `onChange` and `onRecentChange` callbacks are ineffective @RylanBot ([#5545](https://github.com/Tencent/tdesign-vue-next/pull/5545))
- `Input`: Fix the issue where input box loses reactivity after actively losing focus in `composition` method @QuentinHsu ([#5538](https://github.com/Tencent/tdesign-vue-next/pull/5538))
- `InputNumber`: Fix display difference issue caused by rounding after enabling `decimalPlaces` @QuentinHsu ([#5522](https://github.com/Tencent/tdesign-vue-next/pull/5522))
- `Select`: Fix the issue where values that do not exist in options cannot be displayed properly in multiple selection scenario in version `1.13.1` @RSS1102 ([#5553](https://github.com/Tencent/tdesign-vue-next/pull/5553))
- `Table`: Optimize the issue where selected column data is inconsistent with displayed column data when closing column configuration popup @RSS1102 ([#5546](https://github.com/Tencent/tdesign-vue-next/pull/5546))

### 🚧 Others

- `Drawer`: Fix the issue where `cancelBtn` and `confirmBtn` types are missing `null` type declaration @RSS1102 ([#5555](https://github.com/Tencent/tdesign-vue-next/pull/5555))

## 🌈 1.13.1 `2025-05-29`

### 🚀 Features

- `ConfigProvider`: `FormConfig` adds `requiredMarkPosition` for global configuration of `requiredMark` position @Wesley-0808 ([#5510](https://github.com/Tencent/tdesign-vue-next/pull/5510))
- `Progress`: When `theme=plump`, when the progress bar fill area size is large enough to accommodate percentage content, the content will automatically be displayed in the progress bar fill area, otherwise it will be displayed to the right of the progress bar fill area, please refer to documentation examples for specific presentation @RSS1102 @Soya-xy ([#5460](https://github.com/Tencent/tdesign-vue-next/pull/5460))
- `Select`: `valueDisplay` parameter `value` returns complete option content for scenarios using other parameters for display customization @RSS1102 ([#5509](https://github.com/Tencent/tdesign-vue-next/pull/5509))

### 🐞 Bug Fixes

- `Dropdown`: Fix display issue with extra margin in default dropdown menu style @QuentinHsu ([common#2151](https://github.com/Tencent/tdesign-common/pull/2151))
- `Progress`: Fix abnormality where default `label` cannot be displayed properly after declaring `label` parameter @Soya-xy @l123wx ([#5507](https://github.com/Tencent/tdesign-vue-next/pull/5507)) ([#5517](https://github.com/Tencent/tdesign-vue-next/pull/5517))
- `Select`: Fix defect where non-selectable options that are already in selected items can still be deleted through tag button and keyboard in multiple selection mode @Wesley-0808 ([#5488](https://github.com/Tencent/tdesign-vue-next/pull/5488))
- `Transfer`: Optimize component error issue in dynamic data loading scenarios @Wesley-0808 ([#5475](https://github.com/Tencent/tdesign-vue-next/pull/5475))
- `MessagePlugin`: Fix the issue where new `message` cannot be displayed after the node where `attach` is located is cleared in plugin invocation scenario @MrElvin ([#5477](https://github.com/Tencent/tdesign-vue-next/pull/5477))

### 🚧 Others

- Globally handle the issue where APIs that simultaneously exist in `Boolean` and `Slot` methods cannot display default rendering nodes properly after declaring API @Soya-xy ([#5507](https://github.com/Tencent/tdesign-vue-next/pull/5507))
- Optimize slot method judgment to be compatible with more component types @uyarn ([#5521](https://github.com/Tencent/tdesign-vue-next/pull/5521))

## 🌈 1.13.0 `2025-05-14`

### 🚀 Features

- `ColorPicker`: @RylanBot ([#5319](https://github.com/Tencent/tdesign-vue-next/pull/5319)) Please note this change if using gradient mode ⚠️
  - Automatically switch between solid color and gradient mode based on color values from「trigger / recent colors / preset colors」
  - When only gradient mode is enabled, filter non-gradient color values in「preset colors / current color」
  - Add format `HEX8`, remove `HSB`
- `Dialog`: Add `lazy` API, when this configuration is enabled, Dialog will not be rendered directly by default, for lazy loading scenarios, please note this change if you previously depended on `destroyOnClose` to implement initialization without loading ⚠️ @RSS1102 ([#5307](https://github.com/Tencent/tdesign-vue-next/pull/5307))
- `Drawer`: Add `lazy` API, when this configuration is enabled, Drawer will not be rendered directly by default, for lazy loading scenarios @RSS1102, please note this change if you previously depended on `destroyOnClose` to implement initialization without loading ⚠️ ([#5375](https://github.com/Tencent/tdesign-vue-next/pull/5375))
- `TagInput`: Optimize mouse cursor to display as move style in draggable position adjustment state @liweijie0812 ([#5424](https://github.com/Tencent/tdesign-vue-next/pull/5424))
- `TimePicker`: Add `onConfirm` and `onClear` callback methods @Wesley-0808 ([#5349](https://github.com/Tencent/tdesign-vue-next/pull/5349))

### 🐞 Bug Fixes

- `Breadcrumb`: Fix reactivity and console warning issues caused by version `1.12.0` changes @Wesley-0808 ([#5414](https://github.com/Tencent/tdesign-vue-next/pull/5414))
- `Cascader`:
  - Fix the issue where dropdown panel has default margin @reallimengzhe ([#5427](https://github.com/Tencent/tdesign-vue-next/pull/5427))
  - Fix abnormal display issue when options contain extra-long text in different sizes @Shabi-x @uyarn ([#5373](https://github.com/Tencent/tdesign-vue-next/pull/5373))
- `ColorPicker`: @RylanBot
  - Fix abnormal functionality issue when adding recently used colors ([#5428](https://github.com/Tencent/tdesign-vue-next/pull/5428))
  - Abnormal return value formatting when transparency channel is enabled ([#5319](https://github.com/Tencent/tdesign-vue-next/pull/5319))
- `Comment`: Slot content renders incorrectly @QuentinHsu ([#5446](https://github.com/Tencent/tdesign-vue-next/pull/5446))
- `DatePicker`: Fix the issue where `label` slot is invalid @RSS1102 ([#5393](https://github.com/Tencent/tdesign-vue-next/pull/5393))
- `DateRangePicker`: Fix the issue of missing `readonly` type definition @Wesley-0808 ([#5430](https://github.com/Tencent/tdesign-vue-next/pull/5430))
- `Drawer`: Fix the issue where `DrawerPlugin` returns incorrect instance type @Wesley-0808 ([#5444](https://github.com/Tencent/tdesign-vue-next/pull/5444))
- `RadioGroup`: @betavs ([#5417](https://github.com/Tencent/tdesign-vue-next/pull/5417))
  - Fix the issue where incorrect timing of preventing default behavior prevents proper space input
  - Fix the issue where `onChange` event is repeatedly triggered during keyboard operation
- `Select`: Fix the issue where selection binding value is incorrect when `valueType` is `object` and set simultaneously with `keys` @morningbao ([#5374](https://github.com/Tencent/tdesign-vue-next/pull/5374))
- `Space`:
  - Fix the issue where styles are incorrectly applied in nested component scenarios @RylanBot ([#5418](https://github.com/Tencent/tdesign-vue-next/pull/5418))
  - Fix the issue where `fragment` virtual node is not expanded @QuentinHsu ([#5388](https://github.com/Tencent/tdesign-vue-next/pull/5388))
  - Fix the issue where `Teleport` structure is unexpectedly rendered as `SpaceItem` node, causing extra spacing occupation @QuentinHsu ([#5388](https://github.com/Tencent/tdesign-vue-next/pull/5388))
- `Tag`: Fix the issue where `title` property is not rendered when `max-width` is not set @betavs ([#5413](https://github.com/Tencent/tdesign-vue-next/pull/5413))
- `Textarea`: Fix incorrect initial height calculation issue in `autosize` mode @RSS1102 ([#5451](https://github.com/Tencent/tdesign-vue-next/pull/5451))
- `Keyboard`: Fix popup closing conflict issue when using `ESC` key to close popups in combined usage scenarios of `Dialog`, `Drawer` or `other popup components` @Wesley-0808 ([#5143](https://github.com/Tencent/tdesign-vue-next/pull/5143))

### 🚧 Others

- `TagInput`: Optimize `TagInput` logic for handling empty values @yuhengshen ([#5357](https://github.com/Tencent/tdesign-vue-next/pull/5357))

## 🌈 1.12.0 `2025-04-24`

### 🚀 Features

- `Breadcrumb`: Add `ellipsis`, `maxItems`, `itemsAfterCollapse`, `itemsBeforeCollapse` related APIs for collapsed breadcrumb scenarios, please refer to documentation examples for specific usage @Wesley-0808 ([#5261](https://github.com/Tencent/tdesign-vue-next/pull/5261))
- `ColorPicker`: Add `onClear` clear button event callback @mikasayw ([#5109](https://github.com/Tencent/tdesign-vue-next/pull/5109))
- `DatePicker`: Add `readonly` property for readonly configuration @mikasayw ([#5293](https://github.com/Tencent/tdesign-vue-next/pull/5293))
- `Drawer`:
  - Add `DrawerPlugin`, support`plugin function-style`invocation @Wesley-0808 ([#5067](https://github.com/Tencent/tdesign-vue-next/pull/5067))
  - Add `drawerClassName` API for defining drawer's own related class names @Wesley-0808 ([#5067](https://github.com/Tencent/tdesign-vue-next/pull/5067))
- `Form`: Add `requiredMarkPosition` to define the position of required symbols @Wesley-0808 ([#5223](https://github.com/Tencent/tdesign-vue-next/pull/5223))
- `Icon`: Add `logo-miniprogram` mini program, `logo-cnb` cloud native build, `seal` seal, `quote` quote and other icons @taowensheng1997 @uyarn @RADWIMPS426 ([#5355](https://github.com/Tencent/tdesign-vue-next/pull/5355))
- `Select`: Trigger `remove` event callback when unchecking selected items in panel @QuentinHsu ([#5333](https://github.com/Tencent/tdesign-vue-next/pull/5333))
- `Swiper`: Add `cardScale` to support custom scaling ratio in card mode @joinmouse ([#5272](https://github.com/Tencent/tdesign-vue-next/pull/5272))
- `Upload`: Support custom error text in `image-flow` mode @ngyyuusora ([#5326](https://github.com/Tencent/tdesign-vue-next/pull/5326))

### 🐞 Bug Fixes

- `ColorPicker`: Fix the issue where color switching is invalid @mikasayw ([#5282](https://github.com/Tencent/tdesign-vue-next/pull/5282))
- `Drawer`: Optimize the issue where Drawer page content is selected during drag resizing process @joinmouse ([#5233](https://github.com/Tencent/tdesign-vue-next/pull/5233))
- `DatePicker`: Fix the issue where `clearable` still takes effect when `readonly` is `true` @xiaojueshi ([#5303](https://github.com/Tencent/tdesign-vue-next/pull/5303)) ([#5305](https://github.com/Tencent/tdesign-vue-next/pull/5305))
- `InputNumber`:
  - Fix the issue of repeated rendering of `tips` slot @mikasayw ([#5286](https://github.com/Tencent/tdesign-vue-next/pull/5286))
  - Optimize boundary issues of number input box @Sight-wcg([#5358](https://github.com/Tencent/tdesign-vue-next/pull/5358))
- `Menu`: Fix the issue where `menu-item`'s `onClick` event triggers twice @RSS1102 ([#5235](https://github.com/Tencent/tdesign-vue-next/pull/5235))
- `Select`:
  - Fix the issue where `tips` slot is invalid @liweijie0812 ([#5250](https://github.com/Tencent/tdesign-vue-next/pull/5250))
  - Fix abnormal effect issue when `check-all` is an empty string @betavs ([#5221](https://github.com/Tencent/tdesign-vue-next/pull/5221))
  - Fix abnormal option display issue when `label` is not set in version `1.11.x` @RSS1102 ([#5257](https://github.com/Tencent/tdesign-vue-next/pull/5257))
  - Fix the issue where `onEnter` callback parameter is lost in multiple selection scenario, while maintaining consistent enter interaction logic for multiple and single selection @uyarn ([#5361](https://github.com/Tencent/tdesign-vue-next/pull/5361))
  - Fix the issue where `keys` property configuration does not take effect when `content` is used as value @hello-ishine ([#5199](https://github.com/Tencent/tdesign-vue-next/pull/5199))
- `Table`:
  - Fix the issue where select all current page data is not correctly returned when `reserveSelectedRowOnPaginate` is `false` @RSS1102 ([#5248](https://github.com/Tencent/tdesign-vue-next/pull/5248))
  - Fix abnormal row selection behavior caused by unconfigured `checkProps` in column @uyarn ([#5362](https://github.com/Tencent/tdesign-vue-next/pull/5362))
- `Select`: Fix the issue where select all option cannot be selected through keyboard operation in multiple selection scenario @uyarn ([#5361](https://github.com/Tencent/tdesign-vue-next/pull/5361))
- `Swiper`: Optimize default container height to avoid abnormal navigator position issue @uyarn ([#5278](https://github.com/Tencent/tdesign-vue-next/pull/5278))
- `Tabs`:
  - Optimize scenario where Tabs unload error appears when not initialized during route switching @RSS1102 ([#5359](https://github.com/Tencent/tdesign-vue-next/pull/5359))
  - Optimize sliding effect when tabs have extra-long labels @wonkzhang([#5316](https://github.com/Tencent/tdesign-vue-next/pull/5316))
- `Textarea`: Adjust focus timing to delay until component is fully rendered @RSS1102 ([#5153](https://github.com/Tencent/tdesign-vue-next/pull/5153))
- `TreeSelect`: Fix unexpected error when `valueType='object'` without initialized selected data @RSS1102 ([#5322](https://github.com/Tencent/tdesign-vue-next/pull/5322))

### 📝 Documentation

- `Swiper`: Optimize the issue of missing example styles when component jumps to sandbox demo @uyarn ([#5278](https://github.com/Tencent/tdesign-vue-next/pull/5278))
- `Dialog`: Optimize documentation content, unify content description @Wesley-0808 ([#5067](https://github.com/Tencent/tdesign-vue-next/pull/5067))

## 🌈 1.11.5 `2025-03-25`

### 🐞 Bug Fixes

- `Table`:
  - Fix the issue where setting `drag-sort` drag event reports error when table content is not rendered @RSS1102 ([#5224](https://github.com/Tencent/tdesign-vue-next/pull/5224))
  - Fix the issue where expanded detail content text cannot be selected in `Table` @RSS1102 ([#5224](https://github.com/Tencent/tdesign-vue-next/pull/5224))
  - Fix abnormal style issue of selectable row table in Firefox browser @uyarn([#5225](https://github.com/Tencent/tdesign-vue-next/pull/5225))
- `Menu`: Fix the issue where `string` type is missing in `to` definition in `menu-item`'s `props` @calandnong ([#5198](https://github.com/Tencent/tdesign-vue-next/pull/5198))
- `TreeSelect`: Fix missing definition issue of `panelTopContent` and `panelBottomContent` @uyarn ([#5220](https://github.com/Tencent/tdesign-vue-next/pull/5220))
- `Bundle`: Fix usage issue of `esm` product in version `1.11.0` @zhangpaopao0609 ([#5192](https://github.com/Tencent/tdesign-vue-next/pull/5192))

## 🌈 1.11.4 `2025-03-15`

### 🚀 Features

- `Button`: Add related class names for default `shape` to facilitate related customization @Saraph1nes ([#5187](https://github.com/Tencent/tdesign-vue-next/pull/5187))

### 🐞 Bug Fixes

- `Table` : Fix abnormal arrow position issue when floating layer is in upward state in version `1.11.3` @uyarn ([common#2088](https://github.com/Tencent/tdesign-common/pull/2088))
- `Plugin`: Fix DescriptionsItem component prompt issue in `WebStorm` @liweijie0812 ([#5182](https://github.com/Tencent/tdesign-vue-next/pull/5182))

## 🌈 1.11.3 `2025-03-13`

### 🚀 Features

- `ConfigProvider`: Add support for internationalization configuration capability of `@tdesign-vue-next/chat` @uyarn @zydemail
  ([#5179](https://github.com/Tencent/tdesign-vue-next/pull/5179))

### 🐞 Bug Fixes

- `Dialog`: Fix the issue where `t-dialog__cancel` style is still retained when customizing `cancelBtn` text @RSS1102 ([#5157](https://github.com/Tencent/tdesign-vue-next/pull/5157))
- `Table`: Fix the issue where setting `drag-sort` drag event reports error when table content is not rendered @Wesley-0808 ([#5140](https://github.com/Tencent/tdesign-vue-next/pull/5140))
- `Select`: Fix that `filterable` does not need to be set when using `filter` @RSS1102 ([#5169](https://github.com/Tencent/tdesign-vue-next/pull/5169))
- `DatePicker`: Fix incorrect date disable range @RSS1102 ([#5119](https://github.com/Tencent/tdesign-vue-next/pull/5119))
- `ColorPicker`: Fix the issue where clicking clear button does not trigger `onChange` callback @wakisun ([#5111](https://github.com/Tencent/tdesign-vue-next/pull/5111))
- `Select`: Fix the issue where when `valueType = 'object'`, filtering data with existing selected data causes incorrect Tag display for select all. @RSS1102 ([#5167](https://github.com/Tencent/tdesign-vue-next/pull/5167))
- `DatePicker`: Fix `prefixIcon` slot warning issue @uyarn ([#5179](https://github.com/Tencent/tdesign-vue-next/pull/5179))
- `Bundle` : Fix abnormal path issue of some type files in product @zhangpaopao0609 ([#5174](https://github.com/Tencent/tdesign-vue-next/pull/5174))

## 🌈 1.11.2 `2025-03-05`

### 🚀 Features

- `ImageViewer`: Add `imageReferrerpolicy` API, suitable for configuring Referrerpolicy scenarios @Wesley-0808 ([#5134](https://github.com/Tencent/tdesign-vue-next/pull/5134))
- `ImageViewer`: Add `onDownload` API for custom download callback @Wesley-0808 ([#5134](https://github.com/Tencent/tdesign-vue-next/pull/5134))

### 🐞 Bug Fixes

- `Dialog`: Fix the issue where `footer` content cannot be dynamically changed in version `1.11.0` @Wesley-0808 ([#5152](https://github.com/Tencent/tdesign-vue-next/pull/5152))

### 🚧 Others

- `helper`: Fix abnormal prompt issue of some components in `Webstorm` @liweijie0812 ([#5136](https://github.com/Tencent/tdesign-vue-next/pull/5136))

## 🌈 1.11.1 `2025-03-01`

### 🐞 Bug Fixes

- `bundle`: Fix dependency error issue of `cjs` product in version `1.11.0` @uyarn ([#5116](https://github.com/Tencent/tdesign-vue-next/pull/5116))
- `List`: Fix abnormal `scrollTo` instance method issue in version `1.11.0` @uyarn ([#5117](https://github.com/Tencent/tdesign-vue-next/pull/5117))
- `Dialog`: Fix console error issue in version `1.11.0` @Wesley-0808 ([#5126](https://github.com/Tencent/tdesign-vue-next/pull/5126))
- `Table`: Fix the issue where pressing `Ctrl C` copy shortcut clears selected rows @Wesley-0808 ([#5124](https://github.com/Tencent/tdesign-vue-next/pull/5124))

## 🌈 1.11.0 `2025-02-27`

### 🚀 Features

- `AutoComplete`: Add `empty` API for configuring dropdown content display in empty state @liweijie0812 ([#4908](https://github.com/Tencent/tdesign-vue-next/pull/4908))
- `Dialog`: Add `dialogCard` component for non-flow-removed document scenarios @Wesley-0808 ([#5002](https://github.com/Tencent/tdesign-vue-next/pull/5002))
- `Table`: Add `validateTableCellData` instance method for validating table editable cell data @Wesley-0808 ([#5105](https://github.com/Tencent/tdesign-vue-next/pull/5105))

### 🐞 Bug Fixes

- `Select`:
  - Default search method prioritizes displaying exact match items @Cat1007 ([#5051](https://github.com/Tencent/tdesign-vue-next/pull/5051))
  - The issue where clicking clear button in multiple selection scenario repeatedly triggers `change` event @betavs ([#5092](https://github.com/Tencent/tdesign-vue-next/pull/5092))
  - Fix abnormal select all behavior when select all option exists in filterable scenario @RSS1102 @uyarn ([#5104](https://github.com/Tencent/tdesign-vue-next/pull/5104))
- `Tree`: Fix abnormal functionality issue when dynamically switching `expandAll` @RSS1102 ([#4988](https://github.com/Tencent/tdesign-vue-next/pull/4988))
- `Form`: Fix the issue where `status` property is not applied to validation state @RSS1102 ([#5008](https://github.com/Tencent/tdesign-vue-next/pull/5008))
- `Statistic`: Fix precision error issue during value animation when decimalPlaces=0 @liweijie0812 ([#5055](https://github.com/Tencent/tdesign-vue-next/pull/5055))
- `TreeSelect`: Automatically expand selected nodes on first render @RSS1102 ([#5003](https://github.com/Tencent/tdesign-vue-next/pull/5003))

### 📝 Documentation

- `docs`: `ConfigProvider` adds `globalConfig` API documentation, `Layout` subcomponent `Content` adds API documentation @liweijie0812 ([#5090](https://github.com/Tencent/tdesign-vue-next/pull/5090))
- `docs`: Change global configuration page route to `config-provider`, consistent with other components @liweijie0812 ([#5090](https://github.com/Tencent/tdesign-vue-next/pull/5090))

### 🚧 Others

- `plugin`: Add editor prompt functionality for components such as `ConfigProvider`, `Typography` @liweijie0812 ([#5090](https://github.com/Tencent/tdesign-vue-next/pull/5090))
- `dependency`: Adjust component dependency `lodash` to `lodash-es` @zhangpaopao0609 ([#4959](https://github.com/Tencent/tdesign-vue-next/pull/4959))

## 🌈 1.10.7 `2025-01-24`

### 🚀 Features

- `Icon`: Add `logo-alipay`, `logo-behance-filled` and other icons, modify `logo-wecom` icon, remove unreasonable `logo-wecom-filled` icon @uyarn ([#4926](https://github.com/Tencent/tdesign-vue-next/pull/4926))
- `Table`: Support `scrollToElement` method usage in non-virtual scroll scenarios @Cat1007 ([#4946](https://github.com/Tencent/tdesign-vue-next/pull/4946))
- `DatePicker`: Add `multiple` API to support multiple selection scenarios, please refer to examples for specific usage @uyarn ([#4854](https://github.com/Tencent/tdesign-vue-next/pull/4854))

### 🐞 Bug Fixes

- `Select`:
  - Fix rendering error issue when title does not have `group` in grouping scenario @RSS1102 ([#4896](https://github.com/Tencent/tdesign-vue-next/pull/4896))
  - Fix console type error warning when `option value` is `boolean` @SaberA1ter ([#4932](https://github.com/Tencent/tdesign-vue-next/pull/4932))
  - Fix the issue where default style is missing when using `empty` API to customize empty state content @liweijie0812 ([#4909](https://github.com/Tencent/tdesign-vue-next/pull/4909))
  - Fix incorrect usage issue of select all with option `disabled` state @msg-fobbit ([#4947](https://github.com/Tencent/tdesign-vue-next/pull/4947))
- `Progress`: Fix the issue where `status` is invalid when `progress` is 100 @rofixro ([#4895](https://github.com/Tencent/tdesign-vue-next/pull/4895))
- `AutoComplete`: Fix abnormal display issue when options are empty @betavs ([#4907](https://github.com/Tencent/tdesign-vue-next/pull/4907))
- `Breadcrumb`: Fix the issue where clicking triggers both when `herf` and `to` exist simultaneously @rofixro ([#4916](https://github.com/Tencent/tdesign-vue-next/pull/4916))
- `Table`: Fix the issue where default keyboard horizontal scroll operation for wide tables is not supported @uyarn ([#4904](https://github.com/Tencent/tdesign-vue-next/pull/4904))
- `ImageViewer`: Fix flickering issue when clicking overlay to close when `closeOnOverlay` is enabled @huangchen1031 ([#4931](https://github.com/Tencent/tdesign-vue-next/pull/4931))
- `ColorPicker`: Fix the issue where `tabs` position does not follow changes when first opened in gradient mode support @natural1024 ([#4903](https://github.com/Tencent/tdesign-vue-next/pull/4903))
- `Cascader`: Fix style error issue caused by `children` length being `1` at a certain level @msg-fobbit ([#4951](https://github.com/Tencent/tdesign-vue-next/pull/4951))
- `Tabs`: Fix style issue when using slidable `Tabs` with `action` @Wesley-0808 ([#4953](https://github.com/Tencent/tdesign-vue-next/pull/4953))
- `DatePicker`: Fix the issue where week mode selection range style is missing in cross-year scenarios for date range picker @uyarn ([#4854](https://github.com/Tencent/tdesign-vue-next/pull/4854))

### 📝 Documentation

- `Loading`: Remove duplicate examples @RSS1102 ([#4949](https://github.com/Tencent/tdesign-vue-next/pull/4949))
- `Descriptions`: Add usage instructions for `labelStyle` @RSS1102 ([#4950](https://github.com/Tencent/tdesign-vue-next/pull/4950))
- `Plugin`: Update plugin prompt content @liweijie0812 ([#4892](https://github.com/Tencent/tdesign-vue-next/pull/4892))

## 🌈 1.10.6 `2024-12-31`

### 🚀 Features

- `List`: Add `scrollTo` method to support scrolling to specified element, please refer to examples for usage @natural1024 ([#4863](https://github.com/Tencent/tdesign-vue-next/pull/4863))
- `Radio`: Add `theme` API to determine `Radio` style rendered by `options` method @myronliu347 @liweijie0812 ([#4872](https://github.com/Tencent/tdesign-vue-next/pull/4872))

### 🐞 Bug Fixes

- `Table`:
  - Fix the issue where `isFilterValueExist` cannot properly handle `null` value causing inability to clear filters normally @HHaoWang ([#4829](https://github.com/Tencent/tdesign-vue-next/pull/4829))
  - Fix `filterIcon` not taking effect @liweijie0812 ([#4837](https://github.com/Tencent/tdesign-vue-next/pull/4837))
  - Fix abnormal functionality issue of `updateEditedCellValue` in version `1.10.0` @uyarn ([#4869](https://github.com/Tencent/tdesign-vue-next/pull/4869))
  - Fix the issue where deleted rows still exist when using `validateTableData` method for validation after row deletion operation @uyarn ([#4878](https://github.com/Tencent/tdesign-vue-next/pull/4878))
- `Cascader`:
  - Unexpectedly triggers `change` event when `valueType` is `full` @betavs ([#4870](https://github.com/Tencent/tdesign-vue-next/pull/4870))
  - Incorrect invalid value validation logic and code optimization @betavs ([#4870](https://github.com/Tencent/tdesign-vue-next/pull/4870))
- `Dialog`:
  - When both `header` and `closeBtn` are `false`, do not render `header dom` @chensid @ylunwang ([#4841](https://github.com/Tencent/tdesign-vue-next/pull/4841))
  - Fix missing default enabled behavior of `closeOnClickOverlay` and missing mount to `body` behavior after version `1.10.4` @uyarn ([#4877](https://github.com/Tencent/tdesign-vue-next/pull/4877))
- `Swiper`: Fix invalid modification of `current` when `autopaly=false` @liweijie0812 ([#4845](https://github.com/Tencent/tdesign-vue-next/pull/4845))
- `Upload`: Optimize upload component image display style @huangchen1031 ([#4853](https://github.com/Tencent/tdesign-vue-next/pull/4853))
- `Slider`: Slider can drag normally on mobile devices @zd5043039119 ([#4860](https://github.com/Tencent/tdesign-vue-next/pull/4860))
- `DatePicker`: Optimize date range selection panel initialization display logic, keeping right panel greater than left panel @uyarn ([#4879](https://github.com/Tencent/tdesign-vue-next/pull/4879))
- `DateRangePicker`: Fix logic error in start and end value simultaneous existence judgment @betavs ([#4868](https://github.com/Tencent/tdesign-vue-next/pull/4868))
- `Tree`: Fix the issue where defining `value` using `keys` cannot be used together with `scrollTo` @uyarn ([#4880](https://github.com/Tencent/tdesign-vue-next/pull/4880))

### 📝 Documentation

- `Tree`: Add FAQ about unique key value cannot be duplicated issue @RSS1102 @uyarn ([#4852](https://github.com/Tencent/tdesign-vue-next/pull/4852))

## 🌈 1.10.5 `2024-12-10`

### 🚀 Features

- `TimePicker`: Support `readonly` property @RSS1102 ([#4812](https://github.com/Tencent/tdesign-vue-next/pull/4812))
- `DatePicker`: Support `readonly` property @RSS1102 ([#4790](https://github.com/Tencent/tdesign-vue-next/pull/4790))

### 🐞 Bug Fixes

- `Tabs`:
  - Fix production version error caused by render function @Cat1007 ([#4787](https://github.com/Tencent/tdesign-vue-next/pull/4787))
  - Optimize indicator width misalignment issue under `scale` @Cat1007 ([#4786](https://github.com/Tencent/tdesign-vue-next/pull/4786))
- `Transfer`:
  - Fix defect where tree component option disable can still be selected under select all @uyarn ([#4810](https://github.com/Tencent/tdesign-vue-next/pull/4810))
  - Fix abnormal drag sort backward movement functionality @uyarn ([#4810](https://github.com/Tencent/tdesign-vue-next/pull/4810))
- `Table`:
  - Fix the issue where pagination component does not follow changes when setting `size` for paginable table @uyarn ([#4828](https://github.com/Tencent/tdesign-vue-next/pull/4828))
  - Fix `enhanced-table` `disableDataPage` property value passing issue @lxzlx624 ([#4781](https://github.com/Tencent/tdesign-vue-next/pull/4781))
- `Dropdown`: Example `prefixIcon` field should be adjusted to function form @Lnncoco ([#4769](https://github.com/Tencent/tdesign-vue-next/pull/4769))
- `Pagination`: Add `class` to facilitate distinguishing component state @uyarn ([#4828](https://github.com/Tencent/tdesign-vue-next/pull/4828))
- `ColorPicker`: Fix `colorMode` text internationalization @liweijie0812 ([#4778](https://github.com/Tencent/tdesign-vue-next/pull/4778))
- `Dropdown`: Console error issue when `options` is empty @betavs ([#4785](https://github.com/Tencent/tdesign-vue-next/pull/4785))
- `Drawer`: Fix the issue where `closeOnOverlayClick` property default value is `true` causing inability to set global parameters () @PengYYYYY ([#4801](https://github.com/Tencent/tdesign-vue-next/pull/4801))
- `DatePicker`: Fix the issue where `preset` selection fails when `needConfirm` is `false` @Cat1007 ([#4792](https://github.com/Tencent/tdesign-vue-next/pull/4792))
- `Input`: Fix abnormal component state issue when global readonly is set in `Form` @xiaojueshi ([#4818](https://github.com/Tencent/tdesign-vue-next/pull/4818))
- `Tree`: Fix the issue where container width change causes scrollback to top after tree enables virtual scroll @uyarn ([#4826](https://github.com/Tencent/tdesign-vue-next/pull/4826))

### 📝 Documentation

- `Chat`: Add advanced component `AI Chat Dialogue` entry @zydemail ([#4777](https://github.com/Tencent/tdesign-vue-next/pull/4777))

## 🌈 1.10.4 `2024-11-20`

### 🚀 Features

- `Icon`: @uyarn ([#4729](https://github.com/Tencent/tdesign-vue-next/pull/4729))
  - Icon library released version `0.4.0`, adding 907 new icons
  - Naming optimization, `blockchain` renamed to `transform-1`, `gesture-pray-1` renamed to `gesture-open`, `gesture-ranslation-1` renamed to `wave-bye`, `gesture-up-1` renamed to `gesture-typing`, `gesture-up-2` renamed to `gesture-right-slip`, `logo-wechat` renamed to `logo-wechat-stroke-filled`
  - Remove incorrect icons such as `tree-list`, `logo-adobe-photoshop-1`
- `Nuxt` : `@tdesign-vue-next/nuxt` released version `0.1.5`, automatically imports `Typography`, `Empty` components and new icons
- `Switch`: Add `before-change` API for scenarios requiring asynchronous requests @centuryPark ([#4699](https://github.com/Tencent/tdesign-vue-next/pull/4699))
- `Cascader`: In single selection mode when `trigger` is `hover`, panel automatically closes after selecting option @uyarn ([#4717](https://github.com/Tencent/tdesign-vue-next/pull/4717))
- `Checkbox`: Add `title` API for displaying disabled reasons in option display scenarios @liweijie0812 ([#4737](https://github.com/Tencent/tdesign-vue-next/pull/4737))
- `RadioGroup`: Add `readonly` API @liweijie0812 ([#4737](https://github.com/Tencent/tdesign-vue-next/pull/4737))
- `Form`: Change all `readonly` API default values to undefined, fix abnormal behavior when form `readonly` is true and form input components `readonly` is false @liweijie0812 ([#4737](https://github.com/Tencent/tdesign-vue-next/pull/4737))
- `AnchorItem`: Add `customScroll API` to support disabling default scroll animation, allowing users to customize anchor scroll behavior @boogie-ben ([#4386](https://github.com/Tencent/tdesign-vue-next/pull/4386))
- `Dialog`: Add API `BeforeOpen` triggered before dialog executes open animation effect, `BeforeClose` triggered before dialog executes disappear animation effect @Wesley-0808 ([#4733](https://github.com/Tencent/tdesign-vue-next/pull/4733))
- `Drawer`: Add API `BeforeOpen` triggered before drawer executes open animation effect, `BeforeClose` triggered before drawer executes close animation effect @Wesley-0808 ([#4733](https://github.com/Tencent/tdesign-vue-next/pull/4733))

### 🐞 Bug Fixes

- `Input`:
  - Fix the issue where `InputPreValue` does not update to input value when using Chinese input method under `AutoWidth` state @Wesley-0808 ([#4688](https://github.com/Tencent/tdesign-vue-next/pull/4688))
  - Optimize auto width misalignment issue under `scale` @Cat1007 ([#4713](https://github.com/Tencent/tdesign-vue-next/pull/4713))
  - Fix incomplete display issue of `autowidth` in `transform` container introduced in version `1.10.3` @Cat1007 ([#4754](https://github.com/Tencent/tdesign-vue-next/pull/4754))
- `TreeSelect`:
  - Fix `v-model` error when asynchronously loading and `valueType="object"` @ylunwang ([#4734](https://github.com/Tencent/tdesign-vue-next/pull/4734))
  - Fix selection logic when asynchronously loading and `valueMode="onlyLeaf"` ([common#1976](https://github.com/Tencent/tdesign-common/pull/1976)) @ylunwang ([#4734](https://github.com/Tencent/tdesign-vue-next/pull/4734))
- `Menu`:
  - `menu-group`'s `title` slot is invalid @chensid ([#4755](https://github.com/Tencent/tdesign-vue-next/pull/4755))
  - Fix the issue where extra `warning` is generated when project does not include `vue-router` @dsh0416 ([#4719](https://github.com/Tencent/tdesign-vue-next/pull/4719))
- `TagInput`: Fix defect where selected items can still be deleted via `Backspace` key in `readonly` mode @RSS1102 ([#4696](https://github.com/Tencent/tdesign-vue-next/pull/4696))
- `Avatar`: Clear previous image loading failure placeholder after avatar link switch @Cat1007 ([#4724](https://github.com/Tencent/tdesign-vue-next/pull/4724))
- `ColorPicker`: Recently used colors need to be selected before deletion @superNos ([#4720](https://github.com/Tencent/tdesign-vue-next/pull/4720))
- `Tabs`: Incorrect default selected style for `tabs` in `dialog` @chensid ([#4722](https://github.com/Tencent/tdesign-vue-next/pull/4722))
- `Cascader`: Fix abnormal `title` rendering issue when option `label` is non-string @uyarn ([#4759](https://github.com/Tencent/tdesign-vue-next/pull/4759))
- `InputNumber`: Fix the issue where `format` incorrectly acts on `value` under `largeNumber` @uyarn ([#4695](https://github.com/Tencent/tdesign-vue-next/pull/4695))

### 📝 Documentation

- `Icon`: Optimize icon search functionality, support Chinese and English icon search @uyarn ([#4729](https://github.com/Tencent/tdesign-vue-next/pull/4729))

## 🌈 1.10.3 `2024-10-27`

### 🚀 Features

- `TimePicker`: Add `autoSwap` API to support maintaining selected left and right time size order after version `1.10.2` @uyarn ([#4662](https://github.com/Tencent/tdesign-vue-next/pull/4662))
- `Select`: Add `label` parameter to `valueDisplay` @uyarn ([#4645](https://github.com/Tencent/tdesign-vue-next/pull/4645))

### 🐞 Bug Fixes

- `Select`:
  - Fix abnormal rendering issue when using virtual scroll with filtering and custom rendered content @uyarn ([#4677](https://github.com/Tencent/tdesign-vue-next/pull/4677))
  - Fix incorrect interaction behavior where Enter key clears input box in filterable scenario @uyarn ([#4677](https://github.com/Tencent/tdesign-vue-next/pull/4677))
  - Add fault tolerance judgment for some node events @uyarn ([#4677](https://github.com/Tencent/tdesign-vue-next/pull/4677))
  - Fix the issue of using `loading` with bottom scroll event `onScrollToBottom` together @lllllllqw ([#4625](https://github.com/Tencent/tdesign-vue-next/pull/4625))
- `Descriptions`:
  - Fix display issue when setting `span` under `layout` as `vertical` @zhangpaopao0609 ([#4656](https://github.com/Tencent/tdesign-vue-next/pull/4656))
  - Fix rendering issue when `span` is greater than `column` configuration @zhangpaopao0609 ([#4656](https://github.com/Tencent/tdesign-vue-next/pull/4656))
- `Tree`: Fix the issue where custom icon cannot be clicked when there are no child nodes @RSS1102 ([#4638](https://github.com/Tencent/tdesign-vue-next/pull/4638))
- `Space`: Fix the issue of redundant spaces when using `v-if` @Luffy-developer ([#4663](https://github.com/Tencent/tdesign-vue-next/pull/4663))
- `InputNumber`: The issue where focus event still triggers when disabled @betavs ([#4661](https://github.com/Tencent/tdesign-vue-next/pull/4661))
- `DatePicker`: panel top arrow doesn't work when using week mode @RSS1102 ([#4673](https://github.com/Tencent/tdesign-vue-next/pull/4673))
- `Table`: Header merging via colspan under multi-level header @wangyang0210 ([#4669](https://github.com/Tencent/tdesign-vue-next/pull/4669))
- `Input`: Fix the issue where trailing zeros in decimal places cannot be entered when Input type="number" @wilonjiang ([#4660](https://github.com/Tencent/tdesign-vue-next/pull/4660))
- `Drawer`: Fix page shake issue when opening `drawer` @uyarn ([#4671](https://github.com/Tencent/tdesign-vue-next/pull/4671))
- `Dialog`: Fix page shake issue when opening `dialog` @RSS1102 @uyarn ([#4671](https://github.com/Tencent/tdesign-vue-next/pull/4671))

### 📝 Documentation

- `Tree`: Fix `valueMode` API spelling error issue @Simon-He95 ([#4622](https://github.com/Tencent/tdesign-vue-next/pull/4622))
- `Docs`: Fix the issue where `Codesandbox` examples fail to start or need to open devbox to run @RSS1102 ([#4610](https://github.com/Tencent/tdesign-vue-next/pull/4610))

### 🚧 Others

- `Table`: Fix extra `。` in `table` API documentation @Wesley-0808 ([#4683](https://github.com/Tencent/tdesign-vue-next/pull/4683))

## 🌈 1.10.2 `2024-09-27`

### 🚀 Features

- `Table`: Add `t-table__row--expanded` and `t-table__row--folded` in expandable/collapsible scenarios to distinguish expanded and collapsed rows @uyarn ([#4586](https://github.com/Tencent/tdesign-vue-next/pull/4586))
- `Rate`: Add `clearable` API to support clearing rating @uyarn ([#4603](https://github.com/Tencent/tdesign-vue-next/pull/4603))
- `TimePicker`: Support time range picker automatic adjustment of left and right ranges @uyarn ([#4606](https://github.com/Tencent/tdesign-vue-next/pull/4606))
- `i18n`: Internationalization adds Italian `it_IT` and Russian `ru_RU` @liweijie0812 ([#4592](https://github.com/Tencent/tdesign-vue-next/pull/4592))

### 🐞 Bug Fixes

- `Select`:
  - Fix rendering effect when option title is empty string or cleared @uyarn ([#4602](https://github.com/Tencent/tdesign-vue-next/pull/4602))
  - Fix the issue where `blur` event is not triggered normally after selecting option @uyarn ([#4602](https://github.com/Tencent/tdesign-vue-next/pull/4602))
  - Fix the error where options still display disabled when `Form` enables `disabled` and `Select` disables `disabled` @uyarn ([#4580](https://github.com/Tencent/tdesign-vue-next/pull/4580))
- `DatePicker`:
  - Fix incorrect return format issue for year boundary dates under week picker @uyarn ([#4606](https://github.com/Tencent/tdesign-vue-next/pull/4606))
  - Optimize the issue of using week picker with `firstDayOfWeek`, please refer to week picker example code for details @uyarn ([#4606](https://github.com/Tencent/tdesign-vue-next/pull/4606))
- `TreeSelect`: Fix default behavior when clicking parent node option in multiple selection state to be selection @uyarn ([#4579](https://github.com/Tencent/tdesign-vue-next/pull/4579))
- `Tree`: Fix the issue where `expandOnClickNode` does not take effect correctly after configuration in multiple selection mode @uyarn ([#4579](https://github.com/Tencent/tdesign-vue-next/pull/4579))
- `Transfer`: `search` event missing `trigger` parameter @betavs ([#4590](https://github.com/Tencent/tdesign-vue-next/pull/4590))
- `InputNumber`: Fix incorrect type definition of number input box decimal places, changed from `String` to `Number` type @D-xuanmo ([#4599](https://github.com/Tencent/tdesign-vue-next/pull/4599))
- `RangInput`: Fix error when value is empty with `clearable` enabled @liweijie0812 ([#4608](https://github.com/Tencent/tdesign-vue-next/pull/4608))
- `ConfigProvider`: Fix loss of reactivity in global configuration issue @aolyang ([#4612](https://github.com/Tencent/tdesign-vue-next/pull/4612))
- `DateRangePicker`: Fix the issue where `defaultTime` is not correctly handled when configuring time-related formats @uyarn ([#4606](https://github.com/Tencent/tdesign-vue-next/pull/4606))
- `Upload`: Fix the issue where links are not clickable when disabled under some `theme` @uyarn ([#4614](https://github.com/Tencent/tdesign-vue-next/pull/4614))
- `Drawer`: Optimize shadow style for non-modal boxes @RSS1102 @uyarn ([#4614](https://github.com/Tencent/tdesign-vue-next/pull/4614))
- `ColorPicker`: Fix style issue caused by setting `inputProps.width` @RyouSY @uyarn ([#4614](https://github.com/Tencent/tdesign-vue-next/pull/4614))
- `Typography`: Fix `title` font size issue @uyarn ([#4614](https://github.com/Tencent/tdesign-vue-next/pull/4614))
- `Swiper`: Fix the issue where segmented navigation arrow color is not adapted in dark mode @uyarn ([#4614](https://github.com/Tencent/tdesign-vue-next/pull/4614))
- `ImageViewer`: Optimize default zoom ratio of image viewer to reduce flicker effect of wheel zoom @RSS1102 ([#4583](https://github.com/Tencent/tdesign-vue-next/pull/4583))
- `Textarea`: Fix abnormal component issue when setting `autosize` and switching pages @RSS1102 ([#4539](https://github.com/Tencent/tdesign-vue-next/pull/4539))

## 🌈 1.10.1 `2024-09-11`

### 🐞 Bug Fixes

- `Table`: Fix abnormality in some pagination switching scenarios caused by state update issues in nodes with `ellipsis` configuration enabled @uyarn ([#4555](https://github.com/Tencent/tdesign-vue-next/pull/4555))

## 🌈 1.10.0 `2024-09-10`

### 🚀 Features

- `Empty`: Add `Empty` empty state component @HaixingOoO ([#4519](https://github.com/Tencent/tdesign-vue-next/pull/4519))
- `Typography`: Add `Typography` typography component @byq1213 ([#4293](https://github.com/Tencent/tdesign-vue-next/pull/4293))
- `Cascader`:
  - Add cascader panel support for customizing dropdown option content ability @uyarn ([#4513](https://github.com/Tencent/tdesign-vue-next/pull/4513))
  - Add `panelTopContent` and `panelBottomContent` API @uyarn ([#4546](https://github.com/Tencent/tdesign-vue-next/pull/4546))
- `Form`:
  - Add `whitespace` validation default error message @liweijie0812 ([#4508](https://github.com/Tencent/tdesign-vue-next/pull/4508))
  - Add `id` API, form's native `id` attribute, supports working with buttons outside the form through `form` attribute to trigger form events @uyarn ([#4538](https://github.com/Tencent/tdesign-vue-next/pull/4538))
- `Tag`:
  - Add `title` API to control text displayed on mouse hover @liweijie0812 ([#4517](https://github.com/Tencent/tdesign-vue-next/pull/4517))
  - Modify the `dom` node where `maxWidth` takes effect to facilitate controlling text content length @liweijie0812 ([#4532](https://github.com/Tencent/tdesign-vue-next/pull/4532))
- `ConfigProvider`: Add `descriptions.colonText` `rate.rateText` `setpes.checkIcon` support for global configuration @liweijie0812 ([#4476](https://github.com/Tencent/tdesign-vue-next/pull/4476))
- `RadioGroup`: Add `name` property to `change` event callback @taninsist ([#4491](https://github.com/Tencent/tdesign-vue-next/pull/4491))
- `Button`: Add `form` API, native `form` attribute, supports triggering form events of corresponding `id` form through `form` attribute @uyarn ([#4538](https://github.com/Tencent/tdesign-vue-next/pull/4538))
- `InputNumber`: Extend `decimalPlaces` type to support flexible rounding configuration @zhangpaopao0609 ([#4536](https://github.com/Tencent/tdesign-vue-next/pull/4536))

### 🐞 Bug Fixes

- `List`:
  - Fix abnormal container not null checked issue when using virtual scroll list with `v-if` display scenario @zhengchengshi ([#4541](https://github.com/Tencent/tdesign-vue-next/pull/4541))
  - Fix the issue where some `API` does not take effect due to incorrect `props` of `list-item` @summer-077 ([#4544](https://github.com/Tencent/tdesign-vue-next/pull/4544))
- `Tag`: Fix error issue in scenarios where globally replacing `closeBtn` icon @uyarn ([#4494](https://github.com/Tencent/tdesign-vue-next/pull/4494))
- `TimePicker`: Fix the issue where `format` only supports `HH:mm:ss` format @liweijie0812 ([#4505](https://github.com/Tencent/tdesign-vue-next/pull/4505))
- `Table`: Fix the issue where ellipsis style is lost after drag adjusting column width @uyarn ([#4545](https://github.com/Tencent/tdesign-vue-next/pull/4545))

### 🚧 Others

- `Table`: Fix pagination documentation display example error issue @uyarn ([#4501](https://github.com/Tencent/tdesign-vue-next/pull/4501))
- `Menu`: Update related documentation about `MenuItem`'s `routerLink` @Nero978 ([#4543](https://github.com/Tencent/tdesign-vue-next/pull/4543))

## 🌈 1.9.9 `2024-08-16`

### 🚀 Features

- `RangeInput`: Support borderless `borderless` mode @liweijie0812 ([#4442](https://github.com/Tencent/tdesign-vue-next/pull/4442))
- `DateRangePicker`: Support borderless `borderless` mode @liweijie0812 ([#4442](https://github.com/Tencent/tdesign-vue-next/pull/4442))
- `TimeRangePicker`: Support borderless `borderless` mode @liweijie0812 ([#4442](https://github.com/Tencent/tdesign-vue-next/pull/4442))

### 🐞 Bug Fixes

- `Cascader`:
  - Fix the issue where clicking clear button triggers `change` event multiple times @uyarn ([#4478](https://github.com/Tencent/tdesign-vue-next/pull/4478))
  - Fix the issue where clicking clear button after entering value without selecting value in filterable mode incorrectly selects option @uyarn ([#4478](https://github.com/Tencent/tdesign-vue-next/pull/4478))
- `Tabs`:
  - Fix the issue where component has abnormal removal operation due to replacing component `event` event when globally replacing icons @uyarn ([#4485](https://github.com/Tencent/tdesign-vue-next/pull/4485))
  - Fix size issue of `t-tabs__bar` in `dialog` @RyouSY ([#4438](https://github.com/Tencent/tdesign-vue-next/pull/4438))
- `Upload`: Fix the issue where some icons do not support global replacement @uyarn ([#4434](https://github.com/Tencent/tdesign-vue-next/pull/4434))
- `Dialog`: Fix type issue when setting `cancelBtn` and `confirmBtn` to `null` @chouchouji ([#4439](https://github.com/Tencent/tdesign-vue-next/pull/4439))
- `Input`: Fix inaccurate `maxlength` issue @novlan1 ([#4429](https://github.com/Tencent/tdesign-vue-next/pull/4429))
- `TagInput`: Fix defect where `tagProps` does not apply to collapsed tags @uyarn ([#4465](https://github.com/Tencent/tdesign-vue-next/pull/4465))
- `Pagination`: Fix the issue where `onChange` cannot get latest `pageSize` when `pageSize` changes in `pagination` @1379255913 ([#4450](https://github.com/Tencent/tdesign-vue-next/pull/4450))
- `RangeInput`: Clear icon cannot display normally @betavs ([#4453](https://github.com/Tencent/tdesign-vue-next/pull/4453))
- `Dropdown`: Fix incorrect position calculation issue after user modifies `DropdownItem` height due to lack of dynamic calculation @uyarn ([#4484](https://github.com/Tencent/tdesign-vue-next/pull/4484))
- `Table`: Fix incorrect order within ancestor nodes when drag sorting @uyarn ([common#1880](https://github.com/Tencent/tdesign-common/pull/1880))
- `InputNumber`: Fix decimal precision calculation, missing boundary logic starting with `0` leading to calculation errors @uyarn ([common#1879](https://github.com/Tencent/tdesign-common/pull/1879))

### 🚧 Others

- `Progress`: TS type renamed `StatusEnum`=>`ProgressStatus`,`ThemeEnum`=>`ProgressTheme` @liweijie0812 ([#4426](https://github.com/Tencent/tdesign-vue-next/pull/4426))
- `RangeInput`: Add `liveDemo` @liweijie0812 ([#4442](https://github.com/Tencent/tdesign-vue-next/pull/4442))

## 🌈 1.9.8 `2024-07-23`

### 🚀 Features

- `Form`: Support affecting `TagInput` component through form's `readonly` property @xiaojueshi ([#4370](https://github.com/Tencent/tdesign-vue-next/pull/4370))
- `Icon`: Add ordered list icon `list-numbered`, optimize drawing path of `lock-off` @double-deng ([#4378](https://github.com/Tencent/tdesign-vue-next/pull/4378))
- `TreeSelect`: `valueDisplay` callback returns entire node information for input box callback display @uyarn ([#4389](https://github.com/Tencent/tdesign-vue-next/pull/4389))
- `Dropdown`: Add implementation of `panelTopContent` and `panelBottomContent` API @uyarn ([#4388](https://github.com/Tencent/tdesign-vue-next/pull/4388))
- `ImageViewer`: Add `attach` API to support custom mount node for `ImageViewer` @josonyang ([#4405](https://github.com/Tencent/tdesign-vue-next/pull/4405))
- `Tree`: Use `getTreeData` to get tree structure, support `children` being `true` case @josonyang ([#4405](https://github.com/Tencent/tdesign-vue-next/pull/4405))
- `DatePicker`: Add `needConfirm` API to support date time picker saving selected time without clicking confirm button @Cat1007 ([#4411](https://github.com/Tencent/tdesign-vue-next/pull/4411))

### 🐞 Bug Fixes

- `DateRangePicker`: @liweijie0812
  - Fix the issue where disable does not take effect when `Form` form is disabled ([#4380](https://github.com/Tencent/tdesign-vue-next/pull/4380))
  - Fix abnormal `label` style issue ([common#1845](https://github.com/Tencent/tdesign-common/pull/1845))
- `TagInput`: Fix the issue where `Form` component `disabled` property cannot affect `TagInput` component @xiaojueshi ([#4353](https://github.com/Tencent/tdesign-vue-next/pull/4353))
- `Icon`: Fix naming error issue of icon `chart-column` @uyarn ([#4378](https://github.com/Tencent/tdesign-vue-next/pull/4378))
- `Input`: Fix the issue where plain/cipher text can still be switched in disabled state @jby0107 ([#4387](https://github.com/Tencent/tdesign-vue-next/pull/4387))
- `Avatar`: Fix the issue where `max` property does not take effect in multi-level nesting @1379255913 ([#4326](https://github.com/Tencent/tdesign-vue-next/pull/4326))
- `Table`: Fix defect where `thClassName` does not support function and array usage @theBestVayne ([#4406](https://github.com/Tencent/tdesign-vue-next/pull/4406))
- `Breadcrumb`: Fix defect where `_blank` configuration opens two new `Tab` pages @uyarn ([#4421](https://github.com/Tencent/tdesign-vue-next/pull/4421))
- `Notification`: Fix the issue where some node prefixes do not follow `classPrefix` changes @uyarn ([#4421](https://github.com/Tencent/tdesign-vue-next/pull/4421))

### 🚧 Others

- `Table`: Fix text error about `footerAffixedBottom` API in documentation @Tsuj100 ([#4384](https://github.com/Tencent/tdesign-vue-next/pull/4384))

## 🌈 1.9.7 `2024-06-28`

### 🚀 Features

- `Tree`:
  - Add `allowDrop` API to support drag and drop restriction ability @TabSpace ([#4312](https://github.com/Tencent/tdesign-vue-next/pull/4312))
  - `ScrollTo` supports `key` property, supports scrolling to specified node through node unique value, see example code for details @uyarn ([#4334](https://github.com/Tencent/tdesign-vue-next/pull/4334))
- `Descriptions`: Add `tableLayout` property @zhangpaopao0609 ([#4257](https://github.com/Tencent/tdesign-vue-next/pull/4257))
- `Tabs`: Add `scrollPosition` for selected slider scroll final stop position @oljc ([#4269](https://github.com/Tencent/tdesign-vue-next/pull/4269))
- `Dialog`: Add `dialogStyle` and `dialogClassName` API, acting on the dialog itself, facilitating adjustment of dialog own style @uyarn ([#4347](https://github.com/Tencent/tdesign-vue-next/pull/4347))
- `Plugin`: Separately export styles of components related to `Plugin`, supporting some scenarios that modify prefix @uyarn ([#4343](https://github.com/Tencent/tdesign-vue-next/pull/4343))
- `InputNumber`: Support `Form` component's `readonly` API @xiaojueshi ([#4321](https://github.com/Tencent/tdesign-vue-next/pull/4321))

### 🐞 Bug Fixes

- `Select`:
  - Fix the issue where `context.value` obtained by `onEnter` event is incorrect after selecting option with keyboard up/down keys @1379255913 ([#4303](https://github.com/Tencent/tdesign-vue-next/pull/4303))
  - Fix defect where `Option` in `OptionGroup` must use `v-for` to work @1379255913 ([#4318](https://github.com/Tencent/tdesign-vue-next/pull/4318))
- `DatePicker`:
  - Fix incorrect header display issue when switching `mode` in date picker @wilonjiang ([#4292](https://github.com/Tencent/tdesign-vue-next/pull/4292))
  - Fix the issue where component parsing fails due to unmatched `format` when switching `mode` @wilonjiang ([#4292](https://github.com/Tencent/tdesign-vue-next/pull/4292))
- `Table`:
  - Fix column width inconsistency issue when using `tableLayout: auto` with fixed header @Cat1007 ([#4285](https://github.com/Tencent/tdesign-vue-next/pull/4285))
  - Remove unnecessary flag reset in `ellipsis.tsx` @xiaojueshi ([#4349](https://github.com/Tencent/tdesign-vue-next/pull/4349))
- `Tree`:
  - Fix the issue where component does not expose `scrollTo` method, keep `scrollToElement` method @uyarn ([#4334](https://github.com/Tencent/tdesign-vue-next/pull/4334))
  - Fix abnormal node position issue when scrolling multiple times to specified scroll node through `scrollTo` @uyarn ([#4334](https://github.com/Tencent/tdesign-vue-next/pull/4334))
- `Pagination`: Internal current value not modified when selector changes @betavs ([#4284](https://github.com/Tencent/tdesign-vue-next/pull/4284))
- `Cascader`: Fix the issue where clicking on option without `children` does not show previous list @1379255913 ([#4301](https://github.com/Tencent/tdesign-vue-next/pull/4301))

## 🌈 1.9.6 `2024-06-06`

### 🚀 Features

- `Form`: Add `readonly` property to support configuring form as readonly @xiaojueshi ([#4176](https://github.com/Tencent/tdesign-vue-next/pull/4176))
- `Button`: Add `loadingProps` API @novlan1 ([#4219](https://github.com/Tencent/tdesign-vue-next/pull/4219))
- `Breadcrumb`: Optimize judgment condition for displaying `tooltip` when display text `overflow` @xiaojueshi ([#4220](https://github.com/Tencent/tdesign-vue-next/pull/4220))
- `Table`: Optimize judgment condition for displaying `tooltip` when display text `overflow` @xiaojueshi ([#4220](https://github.com/Tencent/tdesign-vue-next/pull/4220))
- `SelectInput`: Add `size` property @1379255913 ([#4229](https://github.com/Tencent/tdesign-vue-next/pull/4229))
- `Watermark`: Enhance watermark anti-tampering capability @oljc ([#4233](https://github.com/Tencent/tdesign-vue-next/pull/4233))
- `Tabs`: Support scrolling operations through wheel or touchpad @oljc ([#4222](https://github.com/Tencent/tdesign-vue-next/pull/4222))
- `DatePicker`: Optimize change logic of date range picker header range, after selection if left range is greater than right range, default adjustment is that left range is always smaller than right range @uyarn ([#4263](https://github.com/Tencent/tdesign-vue-next/pull/4263))
- `Input`: Add `spellCheck` for whether to enable spell checking @liweijie0812 ([#4265](https://github.com/Tencent/tdesign-vue-next/pull/4265))
- `TreeSelect`: Expose `treeRef` externally @novlan1 ([#4235](https://github.com/Tencent/tdesign-vue-next/pull/4235))
- `ImageViewer`: Support native `svg` rendering @josonyang ([#4249](https://github.com/Tencent/tdesign-vue-next/pull/4249))
- `Drawer`: Add maximum and minimum limits when dragging, add `onSizeDragEnd` callback function @ZWkang ([#4009](https://github.com/Tencent/tdesign-vue-next/pull/4009))

### 🐞 Bug Fixes

- `Cascader`:
  - Fix missing `slot` functionality issue for `prefixIcon`, `suffix` and `suffixIcon` @1379255913 ([#4229](https://github.com/Tencent/tdesign-vue-next/pull/4229))
  - Fix `autofocus` functionality failure issue @uyarn ([#4266](https://github.com/Tencent/tdesign-vue-next/pull/4266))
- `Tabs`: Fix slider positioning issue @ZTH520 ([#4207](https://github.com/Tencent/tdesign-vue-next/pull/4207))
- `List`: Fix abnormality issue when enabling virtual scroll @uyarn ([#4208](https://github.com/Tencent/tdesign-vue-next/pull/4208))
- `Table`: Fix combined usage scenario of fixed row and virtual scroll @Cat1007 ([#4145](https://github.com/Tencent/tdesign-vue-next/pull/4145))
- `Select`: Fix abnormal keyboard selection issue after entering filter conditions when remote search is combined with filtering @ZTH520 ([#4218](https://github.com/Tencent/tdesign-vue-next/pull/4218))
- `Table`: Fix warning logic issue of `filter.type` @uyarn ([#4226](https://github.com/Tencent/tdesign-vue-next/pull/4226))
- `InputNumber`: Fix the issue where when `allowInputOverLimit=false` and judging size value, if `value` is `undefined`, Infinity appears @HaixingOoO @uyarn ([#4262](https://github.com/Tencent/tdesign-vue-next/pull/4262))
- `DatePicker`: Fix year parsing error issue under specified `format` and `valueType` @Ericleungs ([#4161](https://github.com/Tencent/tdesign-vue-next/pull/4161))

## 🌈 1.9.5 `2024-05-16`

### 🚀 Features

- `Input`: Add `borderless` API to support borderless mode @uyarn ([#4159](https://github.com/Tencent/tdesign-vue-next/pull/4159))
- `AutoComplete`: Add `borderless` API to support borderless mode @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
- `ColorPicker`: Add `borderless` API to support borderless mode @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
- `TagInput`: Add `borderless` API to support borderless mode @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
- `DatePicker`: @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
- Add `borderless` API to support borderless mode
- Add `label` API to support custom left text
- `TimePicker`:
  - Add `borderless` API to support borderless mode @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
  - Add `valueDisplay` API to support custom display content @liweijie0812 ([#4192](https://github.com/Tencent/tdesign-vue-next/pull/4192))
  - Add `label` API to support custom left text @liweijie0812 ([#4195](https://github.com/Tencent/tdesign-vue-next/pull/4195))
  - Now button no longer displays when setting `preset` API @uyarn ([#4191](https://github.com/Tencent/tdesign-vue-next/pull/4191))
- `Upload`: Add `default` and `content` parameter pass-through in `trigger-button-props` @betavs ([#4126](https://github.com/Tencent/tdesign-vue-next/pull/4126))
- `Radio`: Disable priority `Radio.disabled` > `RadioGroup.disabled` > `Form.disabled` @liweijie0812 ([#4182](https://github.com/Tencent/tdesign-vue-next/pull/4182))
- `Scroll`: Adjust scrollbar compatibility implementation method, optimize issue requiring `autoprefixer` version update in version `1.9.4` @LoopZhou

### 🐞 Bug Fixes

- `Table`:
  - Fix error in scrolling to specified row under virtual scroll @Cat1007 ([#4129](https://github.com/Tencent/tdesign-vue-next/pull/4129))
  - Modify table judgment of content overflow @thc-07 ([#4093](https://github.com/Tencent/tdesign-vue-next/pull/4093))
- `Upload`:
  - Fix abnormal style issue under error type in image upload @uyarn ([#4197](https://github.com/Tencent/tdesign-vue-next/pull/4197))
  - `data` property definition missing `Function` type @betavs ([#4127](https://github.com/Tencent/tdesign-vue-next/pull/4127))
- `Select`: When selection box is inputable, each input triggers popup-visible-change event @Liao-js ([#4137](https://github.com/Tencent/tdesign-vue-next/pull/4137))
- `Transfer`: Fix abnormal issue where default selected values that are not allowed to be removed can still be removed in transfer box @liect ([#4147](https://github.com/Tencent/tdesign-vue-next/pull/4147))
- `Textarea`: Compatible with error reporting issue caused by element not existing when component is destroyed @PDieE ([#4144](https://github.com/Tencent/tdesign-vue-next/pull/4144))
- `Form`: Fix abnormal behavior when form `disabled` is `true` and form input components `disabled` is `false` @uyarn ([#4189](https://github.com/Tencent/tdesign-vue-next/pull/4189))
- `Menu`: Increase style priority of `t-popup__menu`, solve abnormal style issue caused by consistent style priority in dist @uyarn ([#4197](https://github.com/Tencent/tdesign-vue-next/pull/4197))
- `Select`: Optimize issue where selected style overrides disabled style @fython ([#4197](https://github.com/Tencent/tdesign-vue-next/pull/4197))
- `Cascader`: Fix the issue where `Cascader` triggers `change` event multiple times when deleting options in multiple selection state @algerkong ([#4140](https://github.com/Tencent/tdesign-vue-next/pull/4140))
- `ColorPicker`: Fix the issue where channel button position does not change when switching preview color @fennghuang ([#4177](https://github.com/Tencent/tdesign-vue-next/pull/4177))

### 🚧 Others

- `Tabs`: Update slidable tabs example documentation @fennghuang ([#4167](https://github.com/Tencent/tdesign-vue-next/pull/4167))
- `Upload`: Fix abnormal `locale` jump link issue @uyarn ([#4197](https://github.com/Tencent/tdesign-vue-next/pull/4197))

## 🌈 1.9.4 `2024-04-18`

### 🚀 Features

- `Textarea`:
  - Add `allow-input-over-max` property @betavs ([#4086](https://github.com/Tencent/tdesign-vue-next/pull/4086))
  - Add `onValidate` event @betavs ([#4086](https://github.com/Tencent/tdesign-vue-next/pull/4086))
- `Scroll`: Fix abnormal style issue in components with scrollbars such as Table and Select caused by `Chrome 121` version supporting scroll width @loopzhou (common#1765). Please note that projects initialized based on @vue/cli-service 4.x and below versions will be affected by this fix due to outdated `autoprefixer` version, please upgrade @vue/cli-service to 5.0 and above

### 🐞 Bug Fixes

- `DatePicker`: Do not perform initialization parse for `valueType = 'Date'` @Cat1007 ([#4066](https://github.com/Tencent/tdesign-vue-next/pull/4066))
- `Loading`: `hide` function incorrectly closes all `Loading` instances. @XBIsland ([#4081](https://github.com/Tencent/tdesign-vue-next/pull/4081))
- `Popup`: Fix display issue caused by abnormal `document` judgment due to `shadowroot` in `webcomponent` scenario @decadef20 ([#4091](https://github.com/Tencent/tdesign-vue-next/pull/4091))
- `Descriptions`: Fix error when content is empty @zhangpaopao0609 ([#4092](https://github.com/Tencent/tdesign-vue-next/pull/4092))
- `Textarea`: `autosize` does not take effect in `Firefox`. @XBIsland ([#4104](https://github.com/Tencent/tdesign-vue-next/pull/4104))
- `DatePicker`: Fix abnormal selection issue in week and quarter modes in version `1.9.3` @uyarn ([#4096](https://github.com/Tencent/tdesign-vue-next/pull/4096))
- `Tabs`: Fix abnormal position issue when manually adding `tab` after drag sorting @Liao-js ([#4108](https://github.com/Tencent/tdesign-vue-next/pull/4108))
- `Cascader`: Fix custom rendered content not supporting multiple selection @ZTH520 ([#4109](https://github.com/Tencent/tdesign-vue-next/pull/4109))
- `TimePicker`: Fix incorrect preset value issue when no specific range is selected @uyarn ([#4123](https://github.com/Tencent/tdesign-vue-next/pull/4123))
- `Skeleton`: Fix inability to cancel incoming `loading` before reaching `delay` time when setting `delay` delay and `loading` is `true` @boogie-ben ([#4119](https://github.com/Tencent/tdesign-vue-next/pull/4119))
- `BreadcrumbItem`: Fix reading `content` content; fix calling non-function `slot?.default()` issue when text overflows @boogie-ben ([#4120](https://github.com/Tencent/tdesign-vue-next/pull/4120))

## 🌈 1.9.3 `2024-03-29`

### 🐞 Bug Fixes

- `Form`: Fix warning issue in version `1.9.1` @uyarn ([#4060](https://github.com/Tencent/tdesign-vue-next/pull/4060))
- `Loading`: Fix warning for external `directive` usage and naming error in version `1.9.1` @uyarn ([#4060](https://github.com/Tencent/tdesign-vue-next/pull/4060))
- `DatePicker`: Fix abnormal issue using `Date` in version `1.9.1` @uyarn

## 🌈 1.9.1 `2024-03-28`

### 🚀 Features

- `Breadcrumb`: `breadcrumb-item` adds `click` event @uyarn ([#4017](https://github.com/Tencent/tdesign-vue-next/pull/4017))
- `Tag`: Add `color` API to support custom colors @maoyiluo ([#4023](https://github.com/Tencent/tdesign-vue-next/pull/4023))
- `TagInput`: Extend delete functionality of `collapsedItems`
- `DatePicker`: Add `valueDisplay` and `selectInputProps` API to support customizing display content @uyarn ([#4038](https://github.com/Tencent/tdesign-vue-next/pull/4038))

### 🐞 Bug Fixes

- `Descriptions`:
  - Fix missing editor prompt issue for `t-descriptions-item` component @uyarn ([#4006](https://github.com/Tencent/tdesign-vue-next/pull/4006))
  - Optimize adaptive width issue @uyarn ([#4006](https://github.com/Tencent/tdesign-vue-next/pull/4006))
- `Loading`:
  - Fix `preventScrollThrough` parameter invalid when calling `LoadingPlugin`. @XBIsland ([#4040](https://github.com/Tencent/tdesign-vue-next/pull/4040))
  - Fix `v-loading` directive invalid when using `unplugin-vue-components` for on-demand loading @XBIsland ([#4048](https://github.com/Tencent/tdesign-vue-next/pull/4048))
- `Table`:
  - `activeRowList` assignment error when `activeRowType = multiple`. @XBIsland ([#4010](https://github.com/Tencent/tdesign-vue-next/pull/4010))
  - Fix incorrect virtual scroll table total height calculation when data length changes @Cat1007 ([#4016](https://github.com/Tencent/tdesign-vue-next/pull/4016))
- `Notification`: `NotifyPlugin` returns incorrect `NotificationInstance` causing `NotifyPlugin.close` function to incorrectly close component. @XBIsland ([#4014](https://github.com/Tencent/tdesign-vue-next/pull/4014))
- `Form`: Avoid issue where `form-item`'s `label` property still assigns value when `for` is empty @sechi747 ([#4027](https://github.com/Tencent/tdesign-vue-next/pull/4027))
- `Cascader`: Fix style failure issue caused by abnormal `value` data backfill ([#4021](https://github.com/Tencent/tdesign-vue-next/pull/4021)) @XBIsland ([#4025](https://github.com/Tencent/tdesign-vue-next/pull/4025))
- `Tnput`: Fix keyboard operation cannot trigger `blur` event during `hover`. ([#3963](https://github.com/Tencent/tdesign-vue-next/pull/3963)) ([#3903](https://github.com/Tencent/tdesign-vue-next/pull/3903)) ([#3639](https://github.com/Tencent/tdesign-vue-next/pull/3639)) @XBIsland ([#4032](https://github.com/Tencent/tdesign-vue-next/pull/4032))
- `Locale`: Fix abnormal English language pack issue for `Image` and `ImageViewer` @uyarn ([#4038](https://github.com/Tencent/tdesign-vue-next/pull/4038))
- `DatePicker`: Fix calculation error issue when `format` and `valueType` are inconsistent @uyarn ([#4058](https://github.com/Tencent/tdesign-vue-next/pull/4058))
- `Tabs`: Fix console warning issue when using `action` @uyarn ([#4057](https://github.com/Tencent/tdesign-vue-next/pull/4057))
- `ColorPicker`: Fix the issue where `linear-gradient` mode cannot drag to adjust color (#4015) @XBIsland ([#4022](https://github.com/Tencent/tdesign-vue-next/pull/4022))
- `Icon`: Optimize `Icon` description in no network scenario, highlight solution @xiexin12138 ([#4024](https://github.com/Tencent/tdesign-vue-next/pull/4024))

### 🚧 Others

- `Menu`: Remove controversial properties from `demo` @sinbadmaster ([#4049](https://github.com/Tencent/tdesign-vue-next/pull/4049))

## 🌈 1.9.0 `2024-03-07`

### 🚀 Features

- `Description`:
  - Adjust `layout` type definition to string multiple types @chaishi ([#3939](https://github.com/Tencent/tdesign-vue-next/pull/3939))
  - Support nested description components @zhangpaopao0609 ([#3970](https://github.com/Tencent/tdesign-vue-next/pull/3970))
- `Form`: `trigger` supports `submit` @liweijie0812 ([#3910](https://github.com/Tencent/tdesign-vue-next/pull/3910))
- `Demo`: Support `Typescript` code examples @chaishi @uyarn @RSS1102 @HaixingOoO ([#3929](https://github.com/Tencent/tdesign-vue-next/pull/3929))
- `Statistic`: `color` black style adapted to dark mode [(common#1721)](https://github.com/Tencent/tdesign-common/pull/1721) @liweijie0812 ([#3910](https://github.com/Tencent/tdesign-vue-next/pull/3910))
- `Slider`: Support hiding slider number float layer through `label=null` or `label=false` @chaishi ([#3997](https://github.com/Tencent/tdesign-vue-next/pull/3997))
- `Table`: Support global configuration of `size` @Lyan-u ([#3993](https://github.com/Tencent/tdesign-vue-next/pull/3993))
- `Nuxt`: Remove nuxt module from product, adjust to install `@tdesign-vue-next/nuxt` for use, solve abnormal functionality issue when using `es/nuxt`, please refer to Quick Start introduction for detailed usage @uyarn @liweijie0812 ([#4001](https://github.com/Tencent/tdesign-vue-next/pull/4001))

### 🐞 Bug Fixes

- `Table`:
  - Fix `footer` implementation under virtual scroll @Cat1007 ([#3965](https://github.com/Tencent/tdesign-vue-next/pull/3965))
  - Tree structure table, fix invalid expand node issue when asynchronously setting `data` and `expandedTreeNodes` simultaneously (delayed setting is valid), @chaishi ([#3967](https://github.com/Tencent/tdesign-vue-next/pull/3967))
  - Fixed column table, fix column width being squeezed issue in `Dialog`, @chaishi ([#3967](https://github.com/Tencent/tdesign-vue-next/pull/3967))
  - Improve `Table` component `Typescript` type definition @chaishi ([#3936](https://github.com/Tencent/tdesign-vue-next/pull/3936))
  - Fix column drag sort issue @chaishi ([#3968](https://github.com/Tencent/tdesign-vue-next/pull/3968))
  - Fix the issue where `footer` is not refreshed normally when `footer` height updates @Cat1007 ([#3975](https://github.com/Tencent/tdesign-vue-next/pull/3975))
- `Drawer`: Fix the issue where `closeBtn` property `Boolean` type conversion does not take effect @trojanyao ([#3427](https://github.com/Tencent/tdesign-vue-next/pull/3427))
- `Form`: Validation judgment not strict issue @betavs ([#3960](https://github.com/Tencent/tdesign-vue-next/pull/3960))
- `Select`: Fix select createAble selection not triggering change event issue @hkaikai ([#3962](https://github.com/Tencent/tdesign-vue-next/pull/3962))
- `Nuxt`: Fix the issue where `Form` component cannot build normally when used in `nuxt` @richardji202 ([#3977](https://github.com/Tencent/tdesign-vue-next/pull/3977))
- `ColorPicker`: `color` value not synchronized and updated @betavs ([#4005](https://github.com/Tencent/tdesign-vue-next/pull/4005))
- `Drawer`: Fix the issue where `closeBtn` property `Boolean` type conversion does not take effect @trojanyao ([#3427](https://github.com/Tencent/tdesign-vue-next/pull/3427))
- `Affix`: Fix `margin` calculation to avoid `error` @Cat1007 ([#3972](https://github.com/Tencent/tdesign-vue-next/pull/3972))

### 🚧 Others

- `Code`: Editor code hints updated @liweijie0812 ([#3927](https://github.com/Tencent/tdesign-vue-next/pull/3927))

## 🌈 1.8.1 `2024-01-31`

### 🚀 Features

- `Loading`: Support custom `v-loading` configuration, please refer to example code for details @uyarn ([#3911](https://github.com/Tencent/tdesign-vue-next/pull/3911))

### 🐞 Bug Fixes

- `Tabs`:
  - Fix level issue affecting `action` area operation @uyarn ([#3881](https://github.com/Tencent/tdesign-vue-next/pull/3881))
  - Logic fault tolerance processing @betavs ([#3891](https://github.com/Tencent/tdesign-vue-next/pull/3891))
- `Form`:
  - `FormRule` rule `trigger` value type missing `all` option @betavs ([#3875](https://github.com/Tencent/tdesign-vue-next/pull/3875))
  - Fix abnormal calculation of `^` character issue @uyarn ([#3881](https://github.com/Tencent/tdesign-vue-next/pull/3881))
- `Drawer`:
  - When `visible` is `false`, pressing `esc` triggers `onEscKeydown` and `onCancel` events @betavs ([#3836](https://github.com/Tencent/tdesign-vue-next/pull/3836))
  - Fix the issue where any key triggers `Drawer` when `closeOnEscKeydown` is enabled @ruanlinxin ([#3904](https://github.com/Tencent/tdesign-vue-next/pull/3904))
- `Input`: Fix the issue where `focused` style is not removed in disabled state @wilonjiang ([#3840](https://github.com/Tencent/tdesign-vue-next/pull/3840))
- `TreeSelect`: Fix the issue where search box content is not synchronized with `filter` function when filtering is enabled @PeterJayawesome ([#3862](https://github.com/Tencent/tdesign-vue-next/pull/3862))
- `VirtualScroll`: Modify `buffer` implementation in `virtual`, fix incorrect translateY calculation logic @Cat1007 ([#3776](https://github.com/Tencent/tdesign-vue-next/pull/3776))
- `Slider`: @uyarn
  - Fix abnormal usage issue when `step` is set to less than `1` ([#3883](https://github.com/Tencent/tdesign-vue-next/pull/3883))
  - Fix the issue where `onChange` event in `inputProps` cannot be triggered normally ([#3906](https://github.com/Tencent/tdesign-vue-next/pull/3906))
- `Loading`: Fix the issue of not setting `z-index` default value @betavs ([#3881](https://github.com/Tencent/tdesign-vue-next/pull/3881))
- `DatePicker`: Fix abnormal functionality issue when separately configuring `on-visible-change` in `popupProps` @uyarn ([#3908](https://github.com/Tencent/tdesign-vue-next/pull/3908))
- `TagInput`: Fix the issue where `size` in `taginput` does not take effect on default `collapsedItems` @SadWood ([#3847](https://github.com/Tencent/tdesign-vue-next/pull/3847))
- `Radio`: Fix console error issue when pressing Enter @liweijie0812 ([#3896](https://github.com/Tencent/tdesign-vue-next/pull/3896))

### 🚧 Others

- `Form`: `trigger api` documentation updated @liweijie0812 ([#3882](https://github.com/Tencent/tdesign-vue-next/pull/3882))
- `Tree`: Example code changed from `OptionsAPI` to `CompositionAPI` @chaishi ([#3899](https://github.com/Tencent/tdesign-vue-next/pull/3899))
- `Descriptions`: Display colon example text error @czq297297 ([#3841](https://github.com/Tencent/tdesign-vue-next/pull/3841))

## 🌈 1.8.0 `2024-01-09`

### 🚀 Features

- `Descriptions`: Add `Descriptions` description component @zhangpaopao0609 ([#3787](https://github.com/Tencent/tdesign-vue-next/pull/3787))
- `Slider`: Implement `changeEnd` event @Lyan-u ([#3780](https://github.com/Tencent/tdesign-vue-next/pull/3780))
- `Form`: Add `title` property to `Form Item` validation information for displaying complete information when mouse hovers @sosohime ([#3779](https://github.com/Tencent/tdesign-vue-next/pull/3779))
- `ImageViewer`: Add default zoom ratio @timi137137 ([#3678](https://github.com/Tencent/tdesign-vue-next/pull/3678))
- `Radio`: Add `readonly` property @betavs ([#3814](https://github.com/Tencent/tdesign-vue-next/pull/3814))

### 🐞 Bug Fixes

- `Table`:
  - Fix issue where asynchronously loaded rows become first row in row drag sort scenario @chaishi ([#3819](https://github.com/Tencent/tdesign-vue-next/pull/3819))
  - Drag sort scenario, fix issue where newly added elements through `push` of `data` appear in first column @chaishi ([#3822](https://github.com/Tencent/tdesign-vue-next/pull/3822))
  - Fix side effects on virtual `DOM` after `sortablejs` operates on `DOM`. @huangchen1031 ([#3825](https://github.com/Tencent/tdesign-vue-next/pull/3825))
  - Fix the issue where `EnhancedTable` tree table header operation select all selects already disabled selection rows @huangchen1031 @uyarn ([#3832](https://github.com/Tencent/tdesign-vue-next/pull/3832))
- `Cascader`: Fix error when setting `value` to value not existing in `options` in `mutiple & show-all-levels = false` scenario @Zz-ZzzZ ([#3810](https://github.com/Tencent/tdesign-vue-next/pull/3810))
- `DatePicker`: Internationalization switching invalid() @liweijie0812 ([#3818](https://github.com/Tencent/tdesign-vue-next/pull/3818))
- `TagInput`: Solve the issue of being clickable when `disabled` is true @betavs ([#3831](https://github.com/Tencent/tdesign-vue-next/pull/3831))
- `Radio`: Handle issue where `change` event is triggered even in selected state @betavs ([#3782](https://github.com/Tencent/tdesign-vue-next/pull/3782))

## 🌈 1.7.2 `2023-12-22`

### 🚀 Features

- `Upload`:
  - Set `uploadPastedFiles` default value to `true` @chaishi ([#3754](https://github.com/Tencent/tdesign-vue-next/pull/3754))
  - Input box type upload component, add class name `t-upload--theme-file-input` @chaishi ([#3754](https://github.com/Tencent/tdesign-vue-next/pull/3754))
- `Table`: @chaishi ([#3758](https://github.com/Tencent/tdesign-vue-next/pull/3758))
  - Row selection functionality, add `rowSelectionType` to define single/multiple selection, used to support row selection control through `selectOnRowClick` even without configuring `columns: [{ rowKey: "row-select", type: 'single' }]`
  - Row selection functionality, add `rowSelectionAllowUncheck` to control whether uncheck is allowed in single selection scenario
- `ImageViewer`: Image preview, when loading fails, do not display error text, only display icon @chaishi ([#3754](https://github.com/Tencent/tdesign-vue-next/pull/3754))
- `Menu`: Close menu after selection, maintain consistent interaction behavior with other components() @uyarn ([#3764](https://github.com/Tencent/tdesign-vue-next/pull/3764))
- `RadioGroup`: Optimize component style experience, do not execute animation in initial state when `variant` is `default-filled` @loganylwu ([#3765](https://github.com/Tencent/tdesign-vue-next/pull/3765))
- `Card`: `card` component supports passing `loadingProps` parameter @iiimix ([#3731](https://github.com/Tencent/tdesign-vue-next/pull/3731))
- `DatePicker`: Support `cancelRangeSelectLimit` `API` @githubid0719 ([#3718](https://github.com/Tencent/tdesign-vue-next/pull/3718))
- `Dropdown`: Remove special style handling for `left` `item` @uyarn ([#3752](https://github.com/Tencent/tdesign-vue-next/pull/3752))

### 🐞 Bug Fixes

- `ImageViewer`:
  - Remove default value setting to use default value in `globalConfig`, avoid abnormalities in different language environments @sinbadmaster ([#3709](https://github.com/Tencent/tdesign-vue-next/pull/3709))
  - Modify keyboard event binding object to avoid affecting global keyboard events @sinbadmaster ([#3712](https://github.com/Tencent/tdesign-vue-next/pull/3712))
- `Table`:
  - Fix incorrect `trigger` value issue in `column-controller-visible-change` event parameter @chaishi ([#3716](https://github.com/Tencent/tdesign-vue-next/pull/3716))
  - Virtual scroll scenario, fix sticky `Affix` header scroll synchronization issue @Cat1007 ([#3746](https://github.com/Tencent/tdesign-vue-next/pull/3746))
  - Horizontal scroll scenario, fix issue where header does not follow scroll when pressing mouse (without releasing) to scroll horizontally in `Windows` scenario @chaishi ([#3753](https://github.com/Tencent/tdesign-vue-next/pull/3753))
  - Filterable table, fix issue where filter icon is not highlighted when filter value is `0`, @chaishi ([#3753](https://github.com/Tencent/tdesign-vue-next/pull/3753))
  - Initialization failure in `fixedRowHeight` scenario causing virtual scroll to not take effect @Cat1007 ([#3739](https://github.com/Tencent/tdesign-vue-next/pull/3739))
  - Fix table precision, avoid unexpected scrollbars due to precision errors between header and table @Cat1007 ([#3747](https://github.com/Tencent/tdesign-vue-next/pull/3747))
- `Tree`:
  - Handle `height` property invalid issue @betavs ([#3717](https://github.com/Tencent/tdesign-vue-next/pull/3717))
  - Solve abnormal selected state initialization issue @TabSpace ([#3742](https://github.com/Tencent/tdesign-vue-next/pull/3742))
- `ImageViewer`: Mouse wheel zoom conforms to operational intuition @sinbadmaster ([#3738](https://github.com/Tencent/tdesign-vue-next/pull/3738))
- `DateRangePicker`: Fix issue where left and right months are the same when opening panel for the first time after selecting dates in the same month in December @Lyan-u ([#3727](https://github.com/Tencent/tdesign-vue-next/pull/3727))
- `Dialog`: Fix timing of `DialogPlugin` obtaining element operation `className` @Cat1007 ([#3732](https://github.com/Tencent/tdesign-vue-next/pull/3732))
- `DatePicker`: Fix the issue where suffix icon color changes after date selection is disabled @HaixingOoO @uyarn ([#3752](https://github.com/Tencent/tdesign-vue-next/pull/3752))
- `Table`: Fix `Shift` continuous selection failure issue in version `1.7.1`, @chaishi ([#3753](https://github.com/Tencent/tdesign-vue-next/pull/3753))
- `Select`: Fix the issue where filtered input content is not properly cleared when reopening after version `1.6.0` @uyarn ([#3762](https://github.com/Tencent/tdesign-vue-next/pull/3762))
- `TreeSelect`: Fix the issue where filtered input content is not cleared when reopening under filterable mode @uyarn ([#3762](https://github.com/Tencent/tdesign-vue-next/pull/3762))
- `Upload`: Fix issue where state cannot return to component initial state after canceling drag upload, @chaishi ([#3754](https://github.com/Tencent/tdesign-vue-next/pull/3754))
- `InputNumber`: When `allowInputOverLimit` is `false`, `onBlur` does not trigger when number exceeds maximum value @zhaodesen ([#3722](https://github.com/Tencent/tdesign-vue-next/pull/3722))
- `Pagination`: Change total number unit from `项` to `条`, maintain content consistency @dinghuihua ([common#1687](https://github.com/Tencent/tdesign-common/pull/1687))

### 🚧 Others

- `Dialog`: Add unified dialog management hooks @AuYuHui ([#3635](https://github.com/Tencent/tdesign-vue-next/pull/3635))

## 🌈 1.7.1 `2023-12-07`

### 🚀 Features

- `Table`: Support `thClassName` to separately add class name to table header @chaishi ([#3669](https://github.com/Tencent/tdesign-vue-next/pull/3669))
- `TimePicker`: `props.presets` preset quick time selection @liweijie0812 ([#3665](https://github.com/Tencent/tdesign-vue-next/pull/3665))
- `Dropdown`: Add conversion when `DropdownItem` passes `boolean attribute`(#3692) @Zz-ZzzZ ([#3702](https://github.com/Tencent/tdesign-vue-next/pull/3702))

### 🐞 Bug Fixes

- `Tree`:
  - Improve `tree` node disabled state logic @TabSpace ([#3653](https://github.com/Tencent/tdesign-vue-next/pull/3653))
  - `value`, `active`, `expanded` properties support array operations to trigger view changes @TabSpace ([#3682](https://github.com/Tencent/tdesign-vue-next/pull/3682))
- `Select`:
  - Remote search no longer performs local filtering, supports scenarios where options are remotely `trim`med or additionally processed @uyarn ([#3707](https://github.com/Tencent/tdesign-vue-next/pull/3707))
  - Fix defect where keyboard enter key cannot directly select filtered options in non-virtual scroll scenario @uyarn ([#3707](https://github.com/Tencent/tdesign-vue-next/pull/3707))
- `Loading`: `ts` type lost, `volar` hints invalid @liweijie0812 ([#3684](https://github.com/Tencent/tdesign-vue-next/pull/3684))
- `AutoComplete`: Use `lodash/escapeRegExp` to convert keyword text @ZWkang ([#3661](https://github.com/Tencent/tdesign-vue-next/pull/3661))
- `Table`: Local data pagination scenario, fix invalid row selection issue, [#3669](https://github.com/Tencent/tdesign-vue-next/pull/3669) @chaishi ([#3669](https://github.com/Tencent/tdesign-vue-next/pull/3669))
- `DropdownItem`: Handle clickable issue in disabled state @betavs ([#3696](https://github.com/Tencent/tdesign-vue-next/pull/3696))
- `Tabs`: Optimize initialization scroll scenario, further optimize scenarios in the middle @uyarn ([#3699](https://github.com/Tencent/tdesign-vue-next/pull/3699))
- `Popup`: Fix console error @liweijie0812 ([#3705](https://github.com/Tencent/tdesign-vue-next/pull/3705))
- `Pagination`: Pagination component `foldedMaxPageBtn` optimization @DYS1230 ([#3704](https://github.com/Tencent/tdesign-vue-next/pull/3704))
- `BreadcrumbItem`: Fix issue where `target` property set to `_blank` does not open in new tab() @selicens ([#3637](https://github.com/Tencent/tdesign-vue-next/pull/3637))
- `AutoComplete`: Enter does not trigger selection event when no item is selected @liweijie0812 ([#3700](https://github.com/Tencent/tdesign-vue-next/pull/3700))

### 🚧 Others

- `BaseUsage`: Code formatting for basic examples section @coderYangLiu ([#3654](https://github.com/Tencent/tdesign-vue-next/pull/3654))
- `Doc`: Update `CONTRIBUTING.md` @uyarn ([#3681](https://github.com/Tencent/tdesign-vue-next/pull/3681))

## 🌈 1.7.0 `2023-11-22`

### 🚀 Features

- `Statistic`: Add `Statistic` statistical value component @liweijie0812 ([#3329](https://github.com/Tencent/tdesign-vue-next/pull/3329))
- `Loading`: When calling using `Plugin` or directive, hiding `Loading` will remove the `app` instance @Zz-ZzzZ ([#3576](https://github.com/Tencent/tdesign-vue-next/pull/3576))
- `Space`: Support old browsers to display spacing between child elements normally, () @chaishi ([#3565](https://github.com/Tencent/tdesign-vue-next/pull/3565))
- `Input`: `value` supports data type `number` @chaishi ([#3600](https://github.com/Tencent/tdesign-vue-next/pull/3600))
- `Tabs`: Add logic to calculate scroll distance for extra-long scenarios after scrolling @uyarn ([#3624](https://github.com/Tencent/tdesign-vue-next/pull/3624))
- `Tabs`: Support use of `action` @uyarn ([#3624](https://github.com/Tencent/tdesign-vue-next/pull/3624))

### 🐞 Bug Fixes

- `Affix`: Add element null check to avoid element not exist error @chaishi ([#3584](https://github.com/Tencent/tdesign-vue-next/pull/3584))
- `Radio`: `useKeyboard` matches `space` through regex, fix misidentifying delete key (`backspace`) as space key (`space`) @liweijie0812 ([#3599](https://github.com/Tencent/tdesign-vue-next/pull/3599))
- `Checkbox`: `useKeyboardEvent ` matches `space` through regex, fix misidentifying delete key (`backspace`) as space key (`space`) @liweijie0812 ([#3599](https://github.com/Tencent/tdesign-vue-next/pull/3599))
- `Collapse`: Custom right operation click triggered collapse event () @liweijie0812 ([#3581](https://github.com/Tencent/tdesign-vue-next/pull/3581))
- `Hooks`: Fix error when not using callback `Props` function when using `dragSort` @SuperManito ([#3592](https://github.com/Tencent/tdesign-vue-next/pull/3592))
- `Select`: Fix issue where options cannot be selected by enter key in multiple selection mode after version `1.6.6` @wilonjiang ([#3608](https://github.com/Tencent/tdesign-vue-next/pull/3608))
- `Cascader`: Fix error when default value does not exist in options @PengYYYYY ([#3611](https://github.com/Tencent/tdesign-vue-next/pull/3611))
- `Dialog`: Fix error when closing more than three nested levels with `attach="body"` `destroyOnClose` @AuYuHui ([#3619](https://github.com/Tencent/tdesign-vue-next/pull/3619))
- `Table`: Fix column configuration function failure issue in multi-level header scenario @chaishi ([#3622](https://github.com/Tencent/tdesign-vue-next/pull/3622))

### 🚧 Others

- `Table`: Optimize example code @chaishi ([#3584](https://github.com/Tencent/tdesign-vue-next/pull/3584))

## 🌈 1.6.8 `2023-11-07`

### 🚀 Features

- `ImageViewer`: Add support for `closeOnEscKeydown`, used to control whether ESC key can exit preview, @chaishi ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
- `Upload`: @chaishi
  - Image preview function, add support for passing through all image preview properties `imageViewerProps` ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - ⚠️ Add image upload size limit reminder, businesses with additional separate implementation of this function should note whether there is duplicate display of size limit reminder ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - In multi-file/image upload scenario, when `autoUpload=false`, support using Props property/function/slot and other methods to customize upload button and cancel upload button ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - In multi-file/image upload scenario, when `autoUpload=false`, distinguish between uploaded state and pending upload state ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Batch file upload supports displaying upload failure reason in list ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Add support for `fileListDisplay=null` to control single file or file list not to display ([#3573](https://github.com/Tencent/tdesign-vue-next/pull/3573))

### 🐞 Bug Fixes

- `Table`:
  - Fix cell editing failure issue caused by `v1.6.7` @chaishi ([#3577](https://github.com/Tencent/tdesign-vue-next/pull/3577))
  - Multi-level header + column width adjustment scenario, fix dynamic column header width calculation error @Cat1007 ([#3552](https://github.com/Tencent/tdesign-vue-next/pull/3552))
  - When providing column configuration options, by default only provide leaf columns as configuration options, as the finest granularity configuration method @Cat1007 ([#3555](https://github.com/Tencent/tdesign-vue-next/pull/3555))
  - Fix column width reset judgment issue when columns change @Cat1007 ([#3568](https://github.com/Tencent/tdesign-vue-next/pull/3568))
  - Fix issue where unexpected scrollbars appear due to header being too small or header height update error when dynamic columns change @Cat1007 ([#3557](https://github.com/Tencent/tdesign-vue-next/pull/3557))
- `TreeSelect`: Handle abnormal imported style file issue @betavs ([#3556](https://github.com/Tencent/tdesign-vue-next/pull/3556))
- `Upload`: @chaishi
  - Fix issue where upload file cannot be replaced when `max=1 multiple=false` ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Image upload scenario, fix issue where disabled card cannot be displayed ([#3573](https://github.com/Tencent/tdesign-vue-next/pull/3573))
- `Tree`: Provide api to get tree structure data: getTreeData @TabSpace ([#3571](https://github.com/Tencent/tdesign-vue-next/pull/3571))
- `Dialog`: Fix error when updating className and overwriting component's original className when calling in Plugin mode @Zz-ZzzZ ([#3570](https://github.com/Tencent/tdesign-vue-next/pull/3570))

## 🌈 1.6.7 `2023-11-01`

### 🚀 Features

- `Table`:
  - Editable cell scenario, support updating value of any cell in current row edit state through `updateEditedCellValue` method @chaishi ([#3522](https://github.com/Tencent/tdesign-vue-next/pull/3522))
  - Editable cell, support using `updateEditedCellValue` to update entire row edit state data @chaishi ([#3536](https://github.com/Tencent/tdesign-vue-next/pull/3536))
  - Under multi-level header, dynamic column configuration supports specifying parent column to display all its child columns @Cat1007 ([#3539](https://github.com/Tencent/tdesign-vue-next/pull/3539))
- `Slider`: Add function method parameter support for `label` ([#3470](https://github.com/Tencent/tdesign-vue-next/pull/3470))@liect ([#3502](https://github.com/Tencent/tdesign-vue-next/pull/3502))
- `Timeline`: `TimelineItem` adds `onClick` event @liweijie0812 ([#3512](https://github.com/Tencent/tdesign-vue-next/pull/3512))
- `Select`: Support ability to scroll to visible option range when selecting by keyboard @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))

### 🐞 Bug Fixes

- `Table`:
  - `primaryTableRef` not bound, causing its exported methods to be unusable @AuYuHui ([#3528](https://github.com/Tencent/tdesign-vue-next/pull/3528))
  - Editable cell, fix issue where `editedRow` received by other columns is not the latest data when cell data in a column changes @chaishi ([#3536](https://github.com/Tencent/tdesign-vue-next/pull/3536))
- `Select`:
  - Fix error in selecting filtered items by keyboard enter under virtual scroll @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
  - Fix style defects for small and large sizes in multiple selection mode by @Zzongke ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `Tree`:
  - Improve controlled logic, solve delay in component state passing when `onChange` event is triggered @TabSpace ([#3509](https://github.com/Tencent/tdesign-vue-next/pull/3509))
  - Solve `watch` timing issue @TabSpace ([#3526](https://github.com/Tencent/tdesign-vue-next/pull/3526))
- `Upload`:
  - Fix the issue where progress cannot be displayed when `upload` is manual upload @ziyi99 ([#3531](https://github.com/Tencent/tdesign-vue-next/pull/3531))
  - Fix the issue where `Drop` event is not triggered after drag ends when dragged file does not meet `accept` configuration @ziyi99 ([#3532](https://github.com/Tencent/tdesign-vue-next/pull/3532))
- `Tabs`: Dynamically modifying `TabNav` tab count causes slide button to not meet expectations @betavs ([#3517](https://github.com/Tencent/tdesign-vue-next/pull/3517))
- `Timeline`: Fix incorrect default value of `TimelineItem`'s `dotColor` @liweijie0812 ([#3512](https://github.com/Tencent/tdesign-vue-next/pull/3512))
- `Pagination`: Fix triggering `onCurrentChange` event when current page is passively changed @Zz-ZzzZ ([#3511](https://github.com/Tencent/tdesign-vue-next/pull/3511))
- `Menu`: Fix style issue when menu is collapsed by @RayJason ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `Radio`: Fix corner style defect when there is only one option @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `ColorPicker`: Fix recently used color abnormality issue @liect ([#3515](https://github.com/Tencent/tdesign-vue-next/pull/3515))
- `TreeSelect`: Fix not using `keys` alias @liect ([#3520](https://github.com/Tencent/tdesign-vue-next/pull/3520))

## 🌈 1.6.5 `2023-10-20`

### 🚀 Features

- `TagInput`: Support scrolling in extra-long scroll mode, perform add/delete operations on options @liweijie0812 ([#3501](https://github.com/Tencent/tdesign-vue-next/pull/3501))
- `Tabs`: `destroyOnHide` default value reverts to true, please use with `destroyOnHide` set to false for lazy loading, see example for details @liweijie0812 ([#3504](https://github.com/Tencent/tdesign-vue-next/pull/3504))

### 🐞 Bug Fixes

- `Tree`: Fix the issue where not rendering when `node`'s `value` is `0` @Zz-ZzzZ ([#3500](https://github.com/Tencent/tdesign-vue-next/pull/3500))
- `SelectInput`: Fix issue where input box auto-focuses in non-multiple selection scenarios for components based on `SelectInput` such as `Select` after `1.6.2` @uyarn ([#3506](https://github.com/Tencent/tdesign-vue-next/pull/3506))
- `DatePicker`: Fix console error issue when selecting after `1.6.2` @uyarn ([#3506](https://github.com/Tencent/tdesign-vue-next/pull/3506))

### 🚧 Others

- `Select`: Fix example errors @liect ([#3503](https://github.com/Tencent/tdesign-vue-next/pull/3503))

## 🌈 1.6.4 `2023-10-19`

### 🚀 Features

- `Table`: Filterable table, support automatic closing of filter floating layer after single selection filter (`Radio`) completes selection when setting `confirmEvents: ['onChange']` @chaishi ([#3478](https://github.com/Tencent/tdesign-vue-next/pull/3478))
- `Tabs`: Change `destroyOnHide` default value to `false` @liweijie0812 ([#3467](https://github.com/Tencent/tdesign-vue-next/pull/3467))
- `Tabs`: Add `lazy` to support tab lazy loading @liweijie0812 ([#3467](https://github.com/Tencent/tdesign-vue-next/pull/3467))

### 🐞 Bug Fixes

- `Cascader`:
  - Fix abnormal style expression caused by using `proxy` value for top-level `class` @PengYYYYY ([#3488](https://github.com/Tencent/tdesign-vue-next/pull/3488))
  - Multiple selection scenario, search function not enabled, width adaptive mode, fix issue where width changes on mouse hover ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `SelectInput`:
  - `renderPrefixContent` returns `[null,undefined]` or `[undefined,undefined]`, passing to `input props.label`, causing `input` to render empty `t-input__prefix` node @liweijie0812 ([#3479](https://github.com/Tencent/tdesign-vue-next/pull/3479))
  - Fix inability to input or focus on focusable elements such as "input box", "number input box" in dropdown @chaishi ([#3492](https://github.com/Tencent/tdesign-vue-next/pull/3492))
- `ImageViewer`: Control bar widget center data, precision loss issue when step value is not `0.5` @xiaojueshi ([#3476](https://github.com/Tencent/tdesign-vue-next/pull/3476))
- `DatePicker`: `prefixIcon` slot does not take effect @liweijie0812 ([#3479](https://github.com/Tencent/tdesign-vue-next/pull/3479))
- `TagInput`: Multiple selection scenario, search function not enabled, width adaptive mode, fix issue where width changes on mouse hover ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `Select`: Multiple selection scenario, search function not enabled, width adaptive mode, fix issue where width changes on mouse hover ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `TreeSelect`: Multiple selection scenario, search function not enabled, width adaptive mode, fix issue where width changes on mouse hover ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `Grid`: Fix type issue where `Row` and `Col` child component configuration properties are all required @uyarn ([#3491](https://github.com/Tencent/tdesign-vue-next/pull/3491))

## 🌈 1.6.2 `2023-10-12`

### 🚀 Features

- `Tag`: `CheckTag` supports multiple style tag configurations @chaishi ([#3419](https://github.com/Tencent/tdesign-vue-next/pull/3419))
- `Tag`: Support tag group `CheckTagGroup` selection @chaishi ([#3419](https://github.com/Tencent/tdesign-vue-next/pull/3419))

### 🐞 Bug Fixes

- `Badge`: Border rounded square style([common#1617](https://github.com/Tencent/tdesign-common/pull/1617)) @liweijie0812 ([#3461](https://github.com/Tencent/tdesign-vue-next/pull/3461))
- `Badge`: When `dot` is enabled, ignore shape setting @liweijie0812 ([#3461](https://github.com/Tencent/tdesign-vue-next/pull/3461))
- `Table`: Fix invalid controlled property `activeRowKeys` for row highlighting @chaishi ([#3463](https://github.com/Tencent/tdesign-vue-next/pull/3463))

## 🌈 1.6.1 `2023-10-11`

### 🚀 Features

- `Table`:
  - Keyboard operation, editable cell, support using `Tab` key to switch editable cells for quick modification @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Keyboard operation, optimize row highlight keyboard operation and style, compatible with row selection function @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Keyboard operation, row selection function supports keyboard operations for select, cancel select, select all, cancel select all without setting row highlight @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Tree structure table, support scrolling to specified row through row unique identifier (previously only supported scrolling to specified row through row index) @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Support entire table lazy loading @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Popup`: Component adds instance methods `update/getOverlay/getOverlayState`, used to update or get floating layer content, state, etc. @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Select`: Support keyboard operation dropdown option selection or cancellation @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Cascader`: Support using `valueDisplay` to customize content presentation of selected items @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Tree`: Provide virtual scroll capability @TabSpace ([#3410](https://github.com/Tencent/tdesign-vue-next/pull/3410))
- `Badge`: `content`, `count` slot support @liweijie0812 ([#3454](https://github.com/Tencent/tdesign-vue-next/pull/3454))

### 🐞 Bug Fixes

- `Input`: Correct focus and blur events, when component is already in focus state, clicking `label/suffix/prefix/icon` and other elements no longer repeatedly triggers blur and focus events @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `TagInput`: Correct focus and blur events, when component is already in focus state, clicking tags no longer repeatedly triggers blur and focus events @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Select`:
  - Correct focus and blur events, no longer auto blur when dropdown option is selected to continue switching options @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Abnormal functionality when using keyboard up/down keys to select after filtering @liweijie0812 ([#3420](https://github.com/Tencent/tdesign-vue-next/pull/3420))
  - Fix dropdown option flashing @betavs ([#3418](https://github.com/Tencent/tdesign-vue-next/pull/3418))
- `Cascader`:
  - Correct focus and blur events, no longer auto blur when dropdown option is selected to continue switching options @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Fix `cascader` rendering redundant `tag-input__prefix` element causing abnormal expression @PengYYYYY ([#3446](https://github.com/Tencent/tdesign-vue-next/pull/3446))
  - `source` abnormality issue in `change` event @PengYYYYY ([#3456](https://github.com/Tencent/tdesign-vue-next/pull/3456))
- `Tree`: Solve the issue where `setData` method cannot trigger property changes @TabSpace ([#3410](https://github.com/Tencent/tdesign-vue-next/pull/3410))
- `Form`: Fix the issue where parameter is empty when `statusIcon` is function or slot @SBDaQingWa ([#3449](https://github.com/Tencent/tdesign-vue-next/pull/3449))

### 🚧 Others

- docs: Add `CodeSandbox` support @LadyChatterleyLover ([#3422](https://github.com/Tencent/tdesign-vue-next/pull/3422))

## 🌈 1.6.8 `2023-11-07`

### 🚀 Features

- `ImageViewer`: Add support for `closeOnEscKeydown` to control whether ESC key closes preview @chaishi ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
- `Upload`: @chaishi
  - Image preview feature now supports passing through all image preview properties via `imageViewerProps` ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - ⚠️ Added image upload size limit reminder, businesses that already implement this feature should check for duplicate size limit reminders ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Multi-file/image upload scenarios, when `autoUpload=false`, support customizing upload button and cancel upload button using Props/function/slot methods ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Multi-file/image upload scenarios, when `autoUpload=false`, distinguish between uploaded state and pending upload state ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Batch file upload supports displaying upload failure reasons in the list ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Add support for `fileListDisplay=null` to control single file or file list not being displayed ([#3573](https://github.com/Tencent/tdesign-vue-next/pull/3573))

### 🐞 Bug Fixes

- `Table`:
  - Fix cell editing failure issue introduced in `v1.6.7` @chaishi ([#3577](https://github.com/Tencent/tdesign-vue-next/pull/3577))
  - Multi-level header + column width adjustment scenario, fix incorrect calculation of dynamic column header width @Cat1007 ([#3552](https://github.com/Tencent/tdesign-vue-next/pull/3552))
  - When providing column configuration options, only provide leaf columns as configuration options by default, as the finest granularity configuration method @Cat1007 ([#3555](https://github.com/Tencent/tdesign-vue-next/pull/3555))
  - Fix judgment issue of column width reset when columns change @Cat1007 ([#3568](https://github.com/Tencent/tdesign-vue-next/pull/3568))
  - Fix the issue where unexpected scroll bars appear due to header being too small or header height update error when dynamic columns change @Cat1007 ([#3557](https://github.com/Tencent/tdesign-vue-next/pull/3557))
- `TreeSelect`: Handle abnormal imported style files @betavs ([#3556](https://github.com/Tencent/tdesign-vue-next/pull/3556))
- `Upload`: @chaishi
  - Fix issue where files cannot be replaced when `max=1 multiple=false` ([#3566](https://github.com/Tencent/tdesign-vue-next/pull/3566))
  - Image upload scenario, fix issue where disabled card cannot be displayed ([#3573](https://github.com/Tencent/tdesign-vue-next/pull/3573))
- `Tree`: Provide API to get tree structure data: getTreeData @TabSpace ([#3571](https://github.com/Tencent/tdesign-vue-next/pull/3571))
- `Dialog`: Fix error and className override when calling as Plugin @Zz-ZzzZ ([#3570](https://github.com/Tencent/tdesign-vue-next/pull/3570))

## 🌈 1.6.7 `2023-11-01`

### 🚀 Features

- `Table`:
  - Editable cell scenario, support updating current row editing state any cell value through `updateEditedCellValue` method @chaishi ([#3522](https://github.com/Tencent/tdesign-vue-next/pull/3522))
  - Editable cell, support updating entire row editing state data using `updateEditedCellValue` @chaishi ([#3536](https://github.com/Tencent/tdesign-vue-next/pull/3536))
  - Multi-level header, dynamic column configuration supports specifying parent column to display all its child columns @Cat1007 ([#3539](https://github.com/Tencent/tdesign-vue-next/pull/3539))
- `Slider`: Add function parameter support for `label` ([#3470](https://github.com/Tencent/tdesign-vue-next/pull/3470))@liect ([#3502](https://github.com/Tencent/tdesign-vue-next/pull/3502))
- `Timeline`: `TimelineItem` add `onClick` event @liweijie0812 ([#3512](https://github.com/Tencent/tdesign-vue-next/pull/3512))
- `Select`: Support scrolling to visible option range when selecting via keyboard @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))

### 🐞 Bug Fixes

- `Table`:
  - `primaryTableRef` not bound, causing its exported methods to be unusable @AuYuHui ([#3528](https://github.com/Tencent/tdesign-vue-next/pull/3528))
  - Editable cell, fix issue where other columns receive non-latest `editedRow` when a column's cell data changes @chaishi ([#3536](https://github.com/Tencent/tdesign-vue-next/pull/3536))
- `Select`:
  - Fix incorrect keyboard enter selection of filtered items in virtual scrolling @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
  - Fix style defects for small and large sizes in multiple selection by @Zzongke ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `Tree`:
  - Improve controlled logic, resolve delay in component state delivery when `onChange` event triggers @TabSpace ([#3509](https://github.com/Tencent/tdesign-vue-next/pull/3509))
  - Resolve `watch` timing issue @TabSpace ([#3526](https://github.com/Tencent/tdesign-vue-next/pull/3526))
- `Upload`:
  - Fix issue where progress cannot be displayed when `upload` is manual upload @ziyi99 ([#3531](https://github.com/Tencent/tdesign-vue-next/pull/3531))
  - Fix issue where `Drop` event is not triggered after drag ends when dragged file does not meet `accept` configuration @ziyi99 ([#3532](https://github.com/Tencent/tdesign-vue-next/pull/3532))
- `Tabs`: Dynamic modification of `TabNav` tab quantity causes slide button to not meet expectations @betavs ([#3517](https://github.com/Tencent/tdesign-vue-next/pull/3517))
- `Timeline`: Fix incorrect default value of `TimelineItem`'s `dotColor` @liweijie0812 ([#3512](https://github.com/Tencent/tdesign-vue-next/pull/3512))
- `Pagination`: Fix triggering `onCurrentChange` event when current page is passively changed @Zz-ZzzZ ([#3511](https://github.com/Tencent/tdesign-vue-next/pull/3511))
- `Menu`: Fix menu collapse style issue by @RayJason ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `Radio`: Fix corner style defect for single option @uyarn ([#3542](https://github.com/Tencent/tdesign-vue-next/pull/3542))
- `ColorPicker`: Fix recently used colors abnormality @liect ([#3515](https://github.com/Tencent/tdesign-vue-next/pull/3515))
- `TreeSelect`: Fix not using `keys` alias @liect ([#3520](https://github.com/Tencent/tdesign-vue-next/pull/3520))

## 🌈 1.6.5 `2023-10-20`

### 🚀 Features

- `TagInput`: Support scrolling in ultra-long scroll mode, performing add/delete operations on options @liweijie0812 ([#3501](https://github.com/Tencent/tdesign-vue-next/pull/3501))
- `Tabs`: `destroyOnHide` default value reverted to true, please use with `destroyOnHide` set to false for lazy loading, see example for details @liweijie0812 ([#3504](https://github.com/Tencent/tdesign-vue-next/pull/3504))

### 🐞 Bug Fixes

- `Tree`: Fix issue where node with `value` of `0` is not rendered @Zz-ZzzZ ([#3500](https://github.com/Tencent/tdesign-vue-next/pull/3500))
- `SelectInput`: Fix auto-focus input box issue after `1.6.2` for non-multiple selection scenarios based on `SelectInput` components like `Select` @uyarn ([#3506](https://github.com/Tencent/tdesign-vue-next/pull/3506))
- `DatePicker`: Fix console error after selection after `1.6.2` @uyarn ([#3506](https://github.com/Tencent/tdesign-vue-next/pull/3506))

### 🚧 Others

- `Select`: Fix example errors @liect ([#3503](https://github.com/Tencent/tdesign-vue-next/pull/3503))

## 🌈 1.6.4 `2023-10-19`

### 🚀 Features

- `Table`: Filterable table, support setting `confirmEvents: ['onChange']` to automatically close filter popup after radio filter (`Radio`) selection @chaishi ([#3478](https://github.com/Tencent/tdesign-vue-next/pull/3478))
- `Tabs`: `destroyOnHide` default value changed to `false` @liweijie0812 ([#3467](https://github.com/Tencent/tdesign-vue-next/pull/3467))
- `Tabs`: Add `lazy` to support tab lazy loading @liweijie0812 ([#3467](https://github.com/Tencent/tdesign-vue-next/pull/3467))

### 🐞 Bug Fixes

- `Cascader`:
  - Fix top-level `class` using `proxy` value, causing abnormal style performance @PengYYYYY ([#3488](https://github.com/Tencent/tdesign-vue-next/pull/3488))
  - Multiple selection scenario, search function not enabled, width auto-adapt mode, fix width change issue when hovering mouse ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `SelectInput`:
  - `renderPrefixContent` returns `[null,undefined]` or `[undefined,undefined]`, passed to `input props.label`, causing `input` to render empty `t-input__prefix` node @liweijie0812 ([#3479](https://github.com/Tencent/tdesign-vue-next/pull/3479))
  - Fix inability to input or focus on "input box", "number input box" and other focusable elements in dropdown @chaishi ([#3492](https://github.com/Tencent/tdesign-vue-next/pull/3492))
- `ImageViewer`: Control bar center data precision loss when step value is not `0.5` @xiaojueshi ([#3476](https://github.com/Tencent/tdesign-vue-next/pull/3476))
- `DatePicker`: `prefixIcon` slot not working @liweijie0812 ([#3479](https://github.com/Tencent/tdesign-vue-next/pull/3479))
- `TagInput`: Multiple selection scenario, search function not enabled, width auto-adapt mode, fix width change issue when hovering mouse ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `Select`: Multiple selection scenario, search function not enabled, width auto-adapt mode, fix width change issue when hovering mouse ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `TreeSelect`: Multiple selection scenario, search function not enabled, width auto-adapt mode, fix width change issue when hovering mouse ([#1623](https://github.com/Tencent/tdesign-common/pull/1623))
- `Grid`: Fix type issue where both `Row` and `Col` subcomponent configuration properties are required @uyarn ([#3491](https://github.com/Tencent/tdesign-vue-next/pull/3491))

## 🌈 1.6.2 `2023-10-12`

### 🚀 Features

- `Tag`: `CheckTag` supports multiple style tag configurations @chaishi ([#3419](https://github.com/Tencent/tdesign-vue-next/pull/3419))
- `Tag`: Support tag group `CheckTagGroup` selection @chaishi ([#3419](https://github.com/Tencent/tdesign-vue-next/pull/3419))

### 🐞 Bug Fixes

- `Badge`: Border rounded square style ([common#1617](https://github.com/Tencent/tdesign-common/pull/1617)) @liweijie0812 ([#3461](https://github.com/Tencent/tdesign-vue-next/pull/3461))
- `Badge`: Enable `dot` to ignore shape setting @liweijie0812 ([#3461](https://github.com/Tencent/tdesign-vue-next/pull/3461))
- `Table`: Fix row highlight controlled property `activeRowKeys` invalid issue @chaishi ([#3463](https://github.com/Tencent/tdesign-vue-next/pull/3463))

## 🌈 1.6.1 `2023-10-11`

### 🚀 Features

- `Table`:
  - Keyboard operation, editable cells, support using `Tab` key to switch editable cells for quick modification operations @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Keyboard operation, optimize row highlight keyboard operations and styles, compatible with row selection feature @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Keyboard operation, row selection feature supports keyboard operations to select, deselect, select all, deselect all without setting row highlight @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Tree structure table, support scrolling to specified row through row unique identifier (previously only through row index) @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Support entire table lazy loading @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Popup`: Component adds instance methods `update/getOverlay/getOverlayState` for updating or getting overlay content, state, etc @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Select`: Support keyboard operation to select or cancel dropdown options @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Cascader`: Support using `valueDisplay` to customize selected item content presentation @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Tree`: Provide virtual scrolling capability @TabSpace ([#3410](https://github.com/Tencent/tdesign-vue-next/pull/3410))
- `Badge`: `content`, `count` slot support @liweijie0812 ([#3454](https://github.com/Tencent/tdesign-vue-next/pull/3454))

### 🐞 Bug Fixes

- `Input`: Focus and blur event correction, when component is already in focus state, clicking `label/suffix/prefix/icon` elements no longer repeatedly triggers one blur and focus event @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `TagInput`: Focus and blur event correction, when component is already in focus state, clicking tag no longer repeatedly triggers one blur and focus event @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
- `Select`:
  - Focus and blur event correction, dropdown option selection no longer auto-blur to allow continuing to switch options @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Keyboard up/down arrow selection function abnormal after filtering @liweijie0812 ([#3420](https://github.com/Tencent/tdesign-vue-next/pull/3420))
  - Fix dropdown option flash @betavs ([#3418](https://github.com/Tencent/tdesign-vue-next/pull/3418))
- `Cascader`:
  - Focus and blur event correction, dropdown option selection no longer auto-blur to allow continuing to switch options @chaishi ([#3414](https://github.com/Tencent/tdesign-vue-next/pull/3414))
  - Fix `cascader` rendering extra `tag-input__prefix` element causing abnormal performance @PengYYYYY ([#3446](https://github.com/Tencent/tdesign-vue-next/pull/3446))
  - `source` abnormality in `change` event @PengYYYYY ([#3456](https://github.com/Tencent/tdesign-vue-next/pull/3456))
- `Tree`: Resolve issue where `setData` method cannot trigger property changes @TabSpace ([#3410](https://github.com/Tencent/tdesign-vue-next/pull/3410))
- `Form`: Fix the issue where parameter is empty when `statusIcon` is function or slot @SBDaQingWa ([#3449](https://github.com/Tencent/tdesign-vue-next/pull/3449))

### 🚧 Others

- docs: Add `CodeSandbox` support @LadyChatterleyLover ([#3422](https://github.com/Tencent/tdesign-vue-next/pull/3422))

## 🌈 1.5.7 `2023-09-21`

### 🚀 Features

- `Table`: Support configuring all component text through property `local` @chaishi ([#3380](https://github.com/Tencent/tdesign-vue-next/pull/3380))
- `Card`: `title` uses `div` instead of `span` to be more compliant in custom scenarios @uyarn ([#3385](https://github.com/Tencent/tdesign-vue-next/pull/3385))

### 🐞 Bug Fixes

- `Dialog`:
  - Fix `Dialog plugin` event destroys `Dialog` without destroying `wrapper`, causing multiple `wrapper`s on page @Zzongke ([#3383](https://github.com/Tencent/tdesign-vue-next/pull/3383))
  - Fix issue where `confirmLoading` is invalid when confirm button properties are not defined (i.e., `confirmBtn` is not set) @chaishi ([#3393](https://github.com/Tencent/tdesign-vue-next/pull/3393))
- `Table`: Column configuration popup, not destroyed by default when closed @chaishi ([#3380](https://github.com/Tencent/tdesign-vue-next/pull/3380))
- `Checkbox`: Fix exception caused by `checkbox-group`'s `innerValue.value` being `undefined` @Nice-PLQ ([#3405](https://github.com/Tencent/tdesign-vue-next/pull/3405))
- `List`: Fix `list-item` losing `props` exception in version `1.5.6` @uyarn ([#3376](https://github.com/Tencent/tdesign-vue-next/pull/3376))

## 🌈 1.5.6 `2023-09-14`

### 🚀 Features

- `Table`:
  - Editable cells, support passing through editing component event properties `edit.props.onChange` @chaishi ([#3353](https://github.com/Tencent/tdesign-vue-next/pull/3353))
  - Highlightable row table, support mouse click to highlight table row, support keyboard operations to highlight rows (ArrowDown/ArrowUp/Space/ESC/Shift), support continuous highlight row region @chaishi ([#3353](https://github.com/Tencent/tdesign-vue-next/pull/3353))
  - Hoverable table, in addition to mouse hovering table rows, now supports keyboard operations to hover table rows @chaishi ([#3353](https://github.com/Tencent/tdesign-vue-next/pull/3353))
  - Selectable row table, support keyboard operations (ArrowDown/ArrowUp/Space/ESC/Shift) @chaishi ([#3353](https://github.com/Tencent/tdesign-vue-next/pull/3353))
  - In addition to global configuration supporting language configuration, now supports language configuration for individual components through property `local` @chaishi ([#3362](https://github.com/Tencent/tdesign-vue-next/pull/3362))
  - Column configuration feature, support defining `columnControllerTopContent` and `columnControllerBottomContent` to define top or bottom content of column configuration popup @chaishi ([#3362](https://github.com/Tencent/tdesign-vue-next/pull/3362))
  - Column configuration feature, support grouped display of column configuration information, generally used for scenarios where table columns are particularly numerous and need categorical display @chaishi ([#3362](https://github.com/Tencent/tdesign-vue-next/pull/3362))
- `SelectInput`: Add `valueDisplayOptions`, can be configured to also use built-in placeholder and input echo implementation when using `valueDisplay` @ngyyuusora ([#3342](https://github.com/Tencent/tdesign-vue-next/pull/3342))
- `List`: Support virtual scrolling @uyarn ([#3360](https://github.com/Tencent/tdesign-vue-next/pull/3360))
- `TreeSelect`: Support usage of `panelTopContent` and `panelBottomContent` @uyarn ([#3355](https://github.com/Tencent/tdesign-vue-next/pull/3355))

### 🐞 Bug Fixes

- `Table`:
  - Fix issue where pagination component information appears truncated when opening table in Dialog popup @chaishi ([#3352](https://github.com/Tencent/tdesign-vue-next/pull/3352))
  - Column configuration feature, fix issue where each time custom column configuration popup is opened, a new popup is created without removing old popup @chaishi ([#3362](https://github.com/Tencent/tdesign-vue-next/pull/3362))
- `Dialog`:
  - Fix issue where pagination component information appears truncated when opening table in Dialog popup @chaishi ([#3352](https://github.com/Tencent/tdesign-vue-next/pull/3352))
  - Type issue, fix DialogPlugin({ cancenBtn: '取消' }) type missing reminder @chaishi ([#3352](https://github.com/Tencent/tdesign-vue-next/pull/3352))
- `Cascader`: Fix `borderless` invalid @PengYYYYY ([#3359](https://github.com/Tencent/tdesign-vue-next/pull/3359))
- `Pagination`: Fix issue where pagination component information appears truncated when opening table in Dialog popup @chaishi ([#3352](https://github.com/Tencent/tdesign-vue-next/pull/3352))
- `Input`: Fix auto-width calculation error in scenarios where it doesn't display by default and only displays after meeting certain conditions @chaishi ([#3352](https://github.com/Tencent/tdesign-vue-next/pull/3352))
- `useResizeObserver`: Fix missing container element null check @chaishi ([#3372](https://github.com/Tencent/tdesign-vue-next/pull/3372))

### 🚧 Others

- `Tree`: Update filterable tree Demo @liweijie0812 ([#3326](https://github.com/Tencent/tdesign-vue-next/pull/3326))

## 🌈 1.5.4 `2023-09-07`

### 🚀 Features

- `Table`: @chaishi
  - Filterable table, `onFilterChange` event adds parameter `trigger: 'filter-change' | 'confirm' | 'reset' | 'clear'`, indicating the source that triggered the filter condition change ([#3316](https://github.com/Tencent/tdesign-vue-next/pull/3316))
  - Filterable table, support using `filter.label` to separately define filter item alias, can be different from `title` ([#3321](https://github.com/Tencent/tdesign-vue-next/pull/3321))
- `Watermark`: Text adds `fontFamily` property @LadyChatterleyLover ([#3314](https://github.com/Tencent/tdesign-vue-next/pull/3314))
- `Dialog`: @chaishi
  - Support using `confirmLoading` to control confirm button loading state ([#3343](https://github.com/Tencent/tdesign-vue-next/pull/3343))
  - Component instance function adds `confirmDialog.setConfirmLoading(true)` and `confirmDialog.update({ confirmLoading: true })` for setting confirm button loading state ([#3343](https://github.com/Tencent/tdesign-vue-next/pull/3343))
- `TreeSelect`: Tree select supports suffix and suffixIcon @ngyyuusora ([#3290](https://github.com/Tencent/tdesign-vue-next/pull/3290))

### 🐞 Bug Fixes

- `Form`: Fix form component scrollToFirstError invalid issue @dreamlords ([#3294](https://github.com/Tencent/tdesign-vue-next/pull/3294))
- `Table`: @chaishi
  - Filterable table, fix issue where `resetValue` fails to reset to specified `resetValue` value when clearing filters ([#3316](https://github.com/Tencent/tdesign-vue-next/pull/3316))
  - Filterable table, fix issue where filter icon is not highlighted when filter item value is `false` ([#3321](https://github.com/Tencent/tdesign-vue-next/pull/3321))
  - Tree structure, draggable row order adjustment, fix incorrect position of expanded child nodes of last node ([#3296](https://github.com/Tencent/tdesign-vue-next/pull/3296))
  - Tree structure, fix `tree.defaultExpandAll` invalid issue in `v1.5.3` ([#3296](https://github.com/Tencent/tdesign-vue-next/pull/3296))
  - Tree structure table, fix expandedTreeNodes.sync and @expanded-tree-nodes-change invalid when using expandTreeNodeOnClick
  - Support using column configuration even without columnController @ngyyuusora ([#3301](https://github.com/Tencent/tdesign-vue-next/pull/3301))
  - Filterable table, solve display issue of filtered result row text when `title` is defined using function or slot ([#3321](https://github.com/Tencent/tdesign-vue-next/pull/3321))
  - Editable table, fix validation mutual influence issue when multiple editable tables exist simultaneously ([#3341](https://github.com/Tencent/tdesign-vue-next/pull/3341))
- `Image`: Fix issue where `fallback` is invalid after first load failure @chaishi ([#3319](https://github.com/Tencent/tdesign-vue-next/pull/3319))
- `Select`: Fix dropdown box not displaying prefix icon in multiple selection state @LadyChatterleyLover ([#3323](https://github.com/Tencent/tdesign-vue-next/pull/3323))
- `Menu`: Fix defect where `to` property cannot default jump based on `vue-router` when `router` is not configured for double-layer menu @uyarn ([#3325](https://github.com/Tencent/tdesign-vue-next/pull/3325))
- `Breadcrumb`: Fix defect where `to` property cannot default jump based on `vue-router` when `router` is not configured @uyarn ([#3325](https://github.com/Tencent/tdesign-vue-next/pull/3325))
- `Transfer`: Fix transfer component unable to search deep-level tree structure data @LadyChatterleyLover ([#3336](https://github.com/Tencent/tdesign-vue-next/pull/3336))
- `Form`: Fix form component scrollToFirstError invalid issue @dreamlords ([#3294](https://github.com/Tencent/tdesign-vue-next/pull/3294))

## 🌈 1.5.3 `2023-08-29`

### 🚀 Features

- `Upload`: Upload component `theme='image'` does not display upload button in `disabled` state @yuzunyue ([#3277](https://github.com/Tencent/tdesign-vue-next/pull/3277))
- `Input`: Add `maxlength` property `String` type @Zz-ZzzZ ([#3271](https://github.com/Tencent/tdesign-vue-next/pull/3271))
- `Textarea`: Add `maxlength` property `String` type @Zz-ZzzZ ([#3271](https://github.com/Tencent/tdesign-vue-next/pull/3271))
- `Table`: Tree structure, when `expandedTreeNodes` is not set, when `data` changes, automatically reset and collapse all expanded nodes. If you wish to maintain expanded nodes, please use property `expandedTreeNodes` to control expanded nodes after data changes. Reason: Nodes before and after table data changes may be different, `expandedTreeNodes` will naturally be different, component internally cannot predict which nodes to expand in new data @chaishi ([#3283](https://github.com/Tencent/tdesign-vue-next/pull/3283))

### 🐞 Bug Fixes

- `Table`:
  - Drag sort + local data pagination scenario, fix incorrect event parameters `currentIndex/targetIndex/current/target` for drag sort @chaishi ([#3283](https://github.com/Tencent/tdesign-vue-next/pull/3283))
  - Drag sort + local data pagination scenario, fix automatic jump to first page after drag adjusting order in pagination data after second page @chaishi ([#3283](https://github.com/Tencent/tdesign-vue-next/pull/3283))
  - Support drag sort scenario with uncontrolled pagination @chaishi ([#3283](https://github.com/Tencent/tdesign-vue-next/pull/3283))
- `Button`: Fix issue where `button` can still trigger click event in `loading` state @yuzunyue ([#3269](https://github.com/Tencent/tdesign-vue-next/pull/3269))
- `Upload`: Fix image thumbnail not displayed during non-automatic upload @imp2002 ([#3276](https://github.com/Tencent/tdesign-vue-next/pull/3276))
- `Menu`: Fix issue where some properties are invalid when rendering double-layer menu through `v-for` @uyarn ([#3289](https://github.com/Tencent/tdesign-vue-next/pull/3289))
- `Tabs`: Fix issue where using `v-for` does not render when `slot` is defined internally when encapsulating `tabs` component @Zz-ZzzZ ([#3288](https://github.com/Tencent/tdesign-vue-next/pull/3288))
- `Cascader`: Fix `cascader` expansion state performance when cleared @PengYYYYY ([#3284](https://github.com/Tencent/tdesign-vue-next/pull/3284))
- `Message`: Fix `message` not triggering `onClose` event @Zzongke ([#3258](https://github.com/Tencent/tdesign-vue-next/pull/3258))

### 🚧 Others

- `Table`: Documentation correction `tree.checkStrictly` default value is `false` @chaishi ([#3283](https://github.com/Tencent/tdesign-vue-next/pull/3283))

## 🌈 1.5.2 `2023-08-22`

### 🚀 Features

- `Table`:
  - Support using slot named `ellipsis` or `ellipsis-<colKey>` to customize popup content when overflowing ellipsis, see example code for usage @chaishi ([#3259](https://github.com/Tencent/tdesign-vue-next/pull/3259))
  - Tree structure, support freely controlling expanded nodes through property `expandedTreeNodes.sync`, non-required property @chaishi ([#3260](https://github.com/Tencent/tdesign-vue-next/pull/3260))
  - Tree structure, add component instance method `removeChildren` for removing child nodes @chaishi ([#3260](https://github.com/Tencent/tdesign-vue-next/pull/3260))
- `Switch`: `onchange` parameter adds `context: { e: MouseEvent }` @liweijie0812 ([#3247](https://github.com/Tencent/tdesign-vue-next/pull/3247))
- `Keys`: Global `keys api` references `common.ts` export variable @PengYYYYY ([#3243](https://github.com/Tencent/tdesign-vue-next/pull/3243))
- `Transfer`: Support `targetDraggable`, can sort target list, see example code for specific usage @uyarn ([#3267](https://github.com/Tencent/tdesign-vue-next/pull/3267))

### 🐞 Bug Fixes

- `Menu`: @uyarn ([#3263](https://github.com/Tencent/tdesign-vue-next/pull/3263))
  - Fix route jump function failure issue in normal double-layer menu mode
  - Fix loss of `click` event in normal double-layer menu
- `Table`:
  - Tree structure, fix component instance method expand all `expandAll` issue @chaishi ([#3260](https://github.com/Tencent/tdesign-vue-next/pull/3260))
  - Click row to expand/click row to select, fix issue where `expandOnRowClick` and `selectOnRowClick` cannot independently control row click execution interaction @chaishi ([#3260](https://github.com/Tencent/tdesign-vue-next/pull/3260))
- `Upload`: Fix `showUploadProgress` property not working @imp2002 ([#3245](https://github.com/Tencent/tdesign-vue-next/pull/3245))
- `Switch`: Adjust `disabled` disable priority, `Switch.disabled > Form.disabled` @liweijie0812 ([#3247](https://github.com/Tencent/tdesign-vue-next/pull/3247))
- `Link`: Adjust `disabled` disable priority, `Link.disabled > Form.disabled` @liweijie0812 ([#3252](https://github.com/Tencent/tdesign-vue-next/pull/3252))

### 🚧 Others

- `Transfer`: Tree example adds `keys` configuration for easy understanding of usage @uyarn ([#3267](https://github.com/Tencent/tdesign-vue-next/pull/3267))

## 🌈 1.5.1 `2023-08-15`

### 🚨 Breaking Changes

- `Icon`: @uyarn ([#3174](https://github.com/Tencent/tdesign-vue-next/pull/3174))
  - Add 960 new icons
  - Adjust icon naming, `photo` to `camera`, `books` to `bookmark`, `stop-cirle-1` to `stop-circle-stroke`
  - Remove `money-circle` icon, please check icon page for details

### 🚀 Features

- `Select`:
  - Support passing through `label` property to define internal label name @chaishi ([#3212](https://github.com/Tencent/tdesign-vue-next/pull/3212))
  - Add `keys.disabled` for custom field control of option disable @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `Table`: Editable cell scenario, add `edit.keepEditMode` to keep cell always in edit mode @chaishi ([#3199](https://github.com/Tencent/tdesign-vue-next/pull/3199))
- `Link`: Add passthrough `download` property, support browser direct download @xiaosansiji ([#3201](https://github.com/Tencent/tdesign-vue-next/pull/3201))
- `Guide`: Fully support custom highlight box @zhangpaopao0609 ([#3111](https://github.com/Tencent/tdesign-vue-next/pull/3111))
- `Button`: Support using `tab` key to focus @chaishi ([#3218](https://github.com/Tencent/tdesign-vue-next/pull/3218))
- `Checkbox`: Support using space key to check or uncheck @chaishi ([#3218](https://github.com/Tencent/tdesign-vue-next/pull/3218))
- `Radio`: Support using space key to check or uncheck @chaishi ([#3218](https://github.com/Tencent/tdesign-vue-next/pull/3218))
- `Form`: `FormItem` component supports missing properties `status` and `tips` for defining prompt text in different states; `tips` supports slot form @chaishi ([#3225](https://github.com/Tencent/tdesign-vue-next/pull/3225))
- `InputNumber`: `tips` supports using slot for customization @chaishi ([#3225](https://github.com/Tencent/tdesign-vue-next/pull/3225))
- `TreeSelect`: Add `keys` field for customizing corresponding field aliases in data @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `Cascader`: Add `keys.disabled` for custom field control of node disable @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `Tree`: Add `keys.disabled` for custom field control of node disable @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `Transfer`: Add `keys.disabled` for custom field control of option disable @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `ImageViewer`: Fix image viewer global configuration invalid @sinbadmaster ([#3236](https://github.com/Tencent/tdesign-vue-next/pull/3236))
- `MenuItem`: Fix callback function error after click @PengYYYYY ([#3237](https://github.com/Tencent/tdesign-vue-next/pull/3237))

### 🐞 Bug Fixes

- `Table`:
  - Fix issue where drag sort does not work when `dragSort` is configured as `row-handler-col` @nined9 ([#2717](https://github.com/Tencent/tdesign-vue-next/pull/2717))
  - Virtual scrolling scenario, fix inconsistency between default scrollbar length (position) and after scrolling @chaishi ([#3199](https://github.com/Tencent/tdesign-vue-next/pull/3199))
- `Popup`: `overlayEl` not bound, first time opening cannot locate to selected item @AuYuHui ([#3189](https://github.com/Tencent/tdesign-vue-next/pull/3189))
- `Menu`: Fix issue where same `MenuItem` triggers `onChange` multiple times @leezng ([#3187](https://github.com/Tencent/tdesign-vue-next/pull/3187))
- `SelectInput`: Fix dropdown width too narrow in auto-width adapt mode `autoWidth` @chaishi ([#3212](https://github.com/Tencent/tdesign-vue-next/pull/3212))
- `Select`: Fix dropdown width too narrow in auto-width adapt mode `autoWidth` @chaishi ([#3212](https://github.com/Tencent/tdesign-vue-next/pull/3212))
- `Link`: Fix issue where `<a />` tag shows empty `target` attribute when `target` property is not passed @xiaosansiji ([#3201](https://github.com/Tencent/tdesign-vue-next/pull/3201))
- `TreeSelect`: Custom display `tag` close abnormality @sinbadmaster ([#3217](https://github.com/Tencent/tdesign-vue-next/pull/3217))
- `Form`: Fix `scrollToFirstError` unable to scroll to list elements like `<form-item :name="list[${index}].name"` @chaishi ([#3225](https://github.com/Tencent/tdesign-vue-next/pull/3225))
- `ImageViewer`: Clear image view status @sinbadmaster ([#3224](https://github.com/Tencent/tdesign-vue-next/pull/3224))
- `MenuItem`: `onClick` event parameter adjustment @dexterBo ([#3228](https://github.com/Tencent/tdesign-vue-next/pull/3228))
- `Tree`: Fix `tree` component deep watch issue @PengYYYYY ([#3232](https://github.com/Tencent/tdesign-vue-next/pull/3232))

### 🚧 Others

- `Demo`: Fix `form`'s `custom-validator` example code @PengYYYYY ([#3205](https://github.com/Tencent/tdesign-vue-next/pull/3205))
- `Icon`: Add UI to display all icons by category @uyarn ([#3174](https://github.com/Tencent/tdesign-vue-next/pull/3174))
- `InputNumber`: `tips` use unified class name `.t-tips` and `t-is-xxx` @chaishi ([#3225](https://github.com/Tencent/tdesign-vue-next/pull/3225))
- `Cascader`: Supplement `borderless` documentation @PengYYYYY ([#3202](https://github.com/Tencent/tdesign-vue-next/pull/3202))
- `Test`: Fix test warnings @PengYYYYY ([#3229](https://github.com/Tencent/tdesign-vue-next/pull/3229))
- `Affix`: Fix `offsetBottom/offsetTop` documentation description @xiaosansiji ([#3233](https://github.com/Tencent/tdesign-vue-next/pull/3233))
- `Treeselect`: Fix `keys` documentation description @xiaosansiji ([#3233](https://github.com/Tencent/tdesign-vue-next/pull/3233))

## 🌈 1.4.2 `2023-08-02`

### 🚀 Features

- `Table`: Filterable table, when current `filterValue` has not set default value of filter value, no longer pass through `undefined` to filter component, as default value of some components must be array, not `undefined` @chaishi ([#3164](https://github.com/Tencent/tdesign-vue-next/pull/3164))
- `Table`: Filterable table, support passing through `attrs/style/classNames` properties, styles, class names and other information to custom components @chaishi ([#3164](https://github.com/Tencent/tdesign-vue-next/pull/3164))

### 🐞 Bug Fixes

- `Table`: Fixed header fixed column empty data scenario, "No data" misalignment display issue @chaishi ([#3167](https://github.com/Tencent/tdesign-vue-next/pull/3167))
- `Table`: Remote pagination using uncontrolled usage, switching page size exceeding `defaultPageSize` results in incomplete data display @ngyyuusora ([#3173](https://github.com/Tencent/tdesign-vue-next/pull/3173))

### 🚧 Others

- `Image`: Code refactoring @chaishi ([#3167](https://github.com/Tencent/tdesign-vue-next/pull/3167))

## 🌈 1.4.1 `2023-07-27`

### 🐞 Bug Fixes

- `Table`: Editable table validation error message style misalignment @chaishi ([#3155](https://github.com/Tencent/tdesign-vue-next/pull/3155))
- `Tree`: Tree selector single selection cannot be selected @uyarn ([#3159](https://github.com/Tencent/tdesign-vue-next/pull/3159))

### 🚧 Others

- `Common`: Input box components' `tips` use unified text prompt style, note `tips` class name change @chaishi ([#3155](https://github.com/Tencent/tdesign-vue-next/pull/3155))

## 🌈 1.4.0 `2023-07-26`

### 🚀 Features

- `TimePicker`:
  - `disableTime` callback adds millisecond parameter @uyarn ([#3151](https://github.com/Tencent/tdesign-vue-next/pull/3151))
  - Optimize experience when scrolling to unselectable options when displaying unselectable time options @uyarn ([#3151](https://github.com/Tencent/tdesign-vue-next/pull/3151))
- `Menu`: Refactor sidebar navigation submenu expand/collapse animation implementation, fix issue where `SubMenu` menu items cannot be fully displayed when too many @xiaosansiji ([#3140](https://github.com/Tencent/tdesign-vue-next/pull/3140))
- `Image`: Property `src` supports passing in `File` file type to display images @chaishi ([#3136](https://github.com/Tencent/tdesign-vue-next/pull/3136))
- `ImageViewer`: Property `images` supports passing in `File` file type to preview images @chaishi ([#3136](https://github.com/Tencent/tdesign-vue-next/pull/3136))
- `Upload`: File upload list supports displaying thumbnails, controlled through `showThumbnail` property @chaishi ([#3136](https://github.com/Tencent/tdesign-vue-next/pull/3136))

### 🐞 Bug Fixes

- `Table`:
  - Editable table scenario, support setting `colKey` value as chained property, such as: `a.b.c` @chaishi ([#3137](https://github.com/Tencent/tdesign-vue-next/pull/3137))
  - Editable table scenario, row editing, when `edit.props` and `edit.on` are functions, add parameter `updateEditedCellValue` for updating edited state table data @chaishi ([#3137](https://github.com/Tencent/tdesign-vue-next/pull/3137))
  - Column width adjustment + header sticky + column configuration customization comprehensive scenario, when column width decreases, table width cannot restore original width @chaishi ([#3137](https://github.com/Tencent/tdesign-vue-next/pull/3137))
  - Fix issue where event `onValidate` is not triggered after executing `validateTableData` function in editable cell scenario @chaishi ([#3143](https://github.com/Tencent/tdesign-vue-next/pull/3143))
- `Tree`: Fix issue where `actived` value in parameter `context` is opposite to actual state in `active` event @gaoachao ([#3134](https://github.com/Tencent/tdesign-vue-next/pull/3134))
- `Button`: Disable priority, `Button.disabled > Form.disabled` @liweijie0812 ([#3133](https://github.com/Tencent/tdesign-vue-next/pull/3133))
- `InputNumber`: When `decimalPlaces` exists, value meets requirements, but `onChange` event is triggered before user operation @chaishi ([#3145](https://github.com/Tencent/tdesign-vue-next/pull/3145))
- `Menu`: Fix issue where `MenuItem`'s `click` click event does not pass `event` parameter @xiaosansiji ([#3140](https://github.com/Tencent/tdesign-vue-next/pull/3140))

## 🌈 1.3.12 `2023-07-19`

### 🚀 Features

- `Checkbox`: @chaishi ([#3103](https://github.com/Tencent/tdesign-vue-next/pull/3103))
  - Add support for keyboard control to check or uncheck options
  - Add support for `lazyLoad`, for scenarios requiring rendering large amounts of data, or lazy loading complex content/images

### 🐞 Bug Fixes

- `Input`:
  - Remove `Number` from input box `value` type @liweijie0812 ([#3100](https://github.com/Tencent/tdesign-vue-next/pull/3100))
  - Restore default value data type definition for some properties @chaishi ([#3102](https://github.com/Tencent/tdesign-vue-next/pull/3102))
  - Fix `prefixIcon` `padding` style issue @uyarn ([#3113](https://github.com/Tencent/tdesign-vue-next/pull/3113))
- `Rate`: Fix abnormal `tooltip` display when `rate` enables text display and half star @xixileng ([#3097](https://github.com/Tencent/tdesign-vue-next/pull/3097))
- `InputNumber`: Fix issue where `input-number` value is `undefined` when content is empty, should be `null` @xixileng ([#3098](https://github.com/Tencent/tdesign-vue-next/pull/3098))
- `Checkbox`: Fix issue where `Form.disabled` form cannot uniformly control `Checkbox` component disabled state @chaishi ([#3103](https://github.com/Tencent/tdesign-vue-next/pull/3103))
- `Select`: Fix issue where `autofocus` does not work @xixileng ([#3112](https://github.com/Tencent/tdesign-vue-next/pull/3112))
- `Radio`: Optimize option group line wrapping @ontheroad1992 ([#3081](https://github.com/Tencent/tdesign-vue-next/pull/3081))
- `Icon`: Fix issue where `manifest` field affects requests during development @uyarn ([#3113](https://github.com/Tencent/tdesign-vue-next/pull/3113))
- `TagInput`: Fix issue where `tag-input` prefix is not centered and shakes @xixileng @uyarn ([#3113](https://github.com/Tencent/tdesign-vue-next/pull/3113))
- `Transfer`: Fix priority issue between `t-transfer__list-item` and `t-checkbox` @uyarn ([#3113](https://github.com/Tencent/tdesign-vue-next/pull/3113))
- `Select`: Fix issue where content cannot be entered when focused using `tab` key @xixileng ([#3119](https://github.com/Tencent/tdesign-vue-next/pull/3119))
- `Stickytool`: Fix issue where `sticky-item` component cannot update data internally @uyarn ([#3118](https://github.com/Tencent/tdesign-vue-next/pull/3118))
- `Dialog`: `dialog plugin` destroys component instance when executing `destroy` method @xixileng ([#3095](https://github.com/Tencent/tdesign-vue-next/pull/3095))
- `DatePicker`: Optimize resetting default selected area after closing popup @honkinglin ([#3107](https://github.com/Tencent/tdesign-vue-next/pull/3107))
- `Grid`: `Row`'s parameter `gutter` type supplements `lg,xl,xxl` @liweijie0812 ([#3105](https://github.com/Tencent/tdesign-vue-next/pull/3105))

### 🚧 Others

- `Form`: Replace `email` in example code with `t-auto-complete` component @liweijie0812 ([#3101](https://github.com/Tencent/tdesign-vue-next/pull/3101))

## 🌈 1.3.11 `2023-07-12`

### 🚀 Features

- `Upload`: @chaishi ([#3074](https://github.com/Tencent/tdesign-vue-next/pull/3074))
  - Add component instance method, `uploadFilePercent` for updating file upload progress
  - `theme=image`, support using `fileListDisplay` to customize UI content
  - `theme=image`, support clicking name to open new window to visit image
  - Drag upload scenario, support `accept` file type restriction
  - Remove image file name color, use Link component unified color
  - Add file type filtering method getFileList
- `Textarea`: Support dynamically changing `autosize` property @Zz-ZzzZ ([#3077](https://github.com/Tencent/tdesign-vue-next/pull/3077))
- `MenuItem`: Add `API: routerLink`, can specify menu item to render as `Router` controlled jump `a` tag @boogie-ben ([#3057](https://github.com/Tencent/tdesign-vue-next/pull/3057))

### 🐞 Bug Fixes

- `Menu`: @boogie-ben ([#3057](https://github.com/Tencent/tdesign-vue-next/pull/3057))
  - Fix issue where when `MenuItem` renders as `a` tag, `a` tag coverage expands to entire menu item instead of just text portion
  - Fix issue where menu item renders `a` tag and `menu` is in `collapsed` state, menu item content area hidden causing inability to click jump
  - Fix issue where text alignment is inconsistent with normal menu item position when rendering as `a` tag and `popup` appears
- `Table`: Fix issue where table serial number column is not recalculated when page number is actively triggered to update @tanhh326 ([#3071](https://github.com/Tencent/tdesign-vue-next/pull/3071))
- `Upload`: Custom upload method, fix issue where file after successful or failed upload is not correctly returned @chaishi ([#3074](https://github.com/Tencent/tdesign-vue-next/pull/3074))
- `SelectInput`: Fix issue where deleting content in `input` using backspace key also deletes `tag` @tanhh326 ([#3072](https://github.com/Tencent/tdesign-vue-next/pull/3072))
- `DateRangePicker`: Fix issue where `suffix`, `prefix` cannot respond to data change rendering @uyarn ([#3085](https://github.com/Tencent/tdesign-vue-next/pull/3085))

### 🚧 Others

- `Upload`: API adds more English description @chaishi ([#3074](https://github.com/Tencent/tdesign-vue-next/pull/3074))

## 🌈 1.3.10 `2023-07-05`

### 🚀 Features

- `Table`: Tree structure, add row level class name, convenient for business to set styles for different levels @chaishi ([#3037](https://github.com/Tencent/tdesign-vue-next/pull/3037))
- `Form`: FormRules, add default generic type, so it is no longer mandatory to define type, can directly write `FormRule` @chaishi ([#3040](https://github.com/Tencent/tdesign-vue-next/pull/3040))
- `DatePicker`: Add `onConfirm` event @liweijie0812 ([#3033](https://github.com/Tencent/tdesign-vue-next/pull/3033))

### 🐞 Bug Fixes

- `Input`: Fix `limitNumber` partial style issue in `disabled` state @uyarn ([#3034](https://github.com/Tencent/tdesign-vue-next/pull/3034))
- `Tree`: Fix functionality of separately setting `checkable` property @TabSpace @uyarn ([#3034](https://github.com/Tencent/tdesign-vue-next/pull/3034))
- `Table`: Fix enable `multipleSort`, uncontrolled usage not working @ngyyuusora ([#3024](https://github.com/Tencent/tdesign-vue-next/pull/3024))
- `Select`: Fix disabled state in multiple selection @uyarn ([#3054](https://github.com/Tencent/tdesign-vue-next/pull/3054))
- `Calendar`: Fix actual selection range of custom date does not match definition @imp2002 ([#3049](https://github.com/Tencent/tdesign-vue-next/pull/3049))
- `TagInput`: Fix style defect of prefix icon @uyarn ([#3058](https://github.com/Tencent/tdesign-vue-next/pull/3058))
- `SelectInput`: Fix defect of not clearing input content when losing focus @uyarn ([#3058](https://github.com/Tencent/tdesign-vue-next/pull/3058))
- `Submenu`: Fix `popup-props` passthrough issue @Kafuu-Chinocya ([#3061](https://github.com/Tencent/tdesign-vue-next/pull/3061))
- `DatePicker`: Fix error when `value` is `null` @liweijie0812 ([#3053](https://github.com/Tencent/tdesign-vue-next/pull/3053))
- `InputNumber`: Fix not executing correction when input value is `0` @imp2002 ([#3048](https://github.com/Tencent/tdesign-vue-next/pull/3048))

## 🌈 1.3.9 `2023-06-29`

### 🚀 Features

- `Table`: Column width adjustment scenario, add event `onColumnResizeChange`, triggered after column width adjustment @chaishi ([#3007](https://github.com/Tencent/tdesign-vue-next/pull/3007))
- `Image`: Support `referrerpolicy` @btea ([#3014](https://github.com/Tencent/tdesign-vue-next/pull/3014))

### 🐞 Bug Fixes

- `Checkbox`:
  - Checkbox list rendering performance optimization, when selecting or canceling an option, no longer repeatedly render all checkboxes @chaishi ([#3011](https://github.com/Tencent/tdesign-vue-next/pull/3011))
  - Checkbox disable logic priority order fix, should be: `Form.disabled < CheckboxGroup.disabled < Checkbox.disabled` @chaishi ([#3011](https://github.com/Tencent/tdesign-vue-next/pull/3011))
  - Fix select all logic issue with disabled buttons @chaishi ([#3011](https://github.com/Tencent/tdesign-vue-next/pull/3011))
- `Table`: Column configuration and column width adjustment scenario, fix failure to update width when column quantity changes from many to few @chaishi ([#3007](https://github.com/Tencent/tdesign-vue-next/pull/3007))
- `Tabs`: Remove non-existent parameter from `onChange` in documentation @Zz-ZzzZ ([#2974](https://github.com/Tencent/tdesign-vue-next/pull/2974))
- `Dropdown`: Fix defect of losing nodes when rendering component by combining `v-for` and single item @uyarn ([#3026](https://github.com/Tencent/tdesign-vue-next/pull/3026))
- `Pagination`: `onchage` trigger gets old value for `current` @liweijie0812 ([#3030](https://github.com/Tencent/tdesign-vue-next/pull/3030))

### 🚧 Others

- `Docs`: Add English documentation site
- `Dropdown`: Adjust `dropdown` example, add `trigger click` usage @uyarn ([#3026](https://github.com/Tencent/tdesign-vue-next/pull/3026))

## 🌈 1.3.8 `2023-06-20`

### 🐞 Bug Fixes

- `ColorPicker`: @uyarn ([#2996](https://github.com/Tencent/tdesign-vue-next/pull/2996))
  - When initialized in gradient mode, support empty string as initial value
  - Fix type issues for fields like `recentColors`
  - Fix defect where internal dropdown options do not pass through `popupProps`
- `Select`: Fix issue where console warning appears when using `tagName` as key @uyarn ([#2980](https://github.com/Tencent/tdesign-vue-next/pull/2980))
- `Upload`: `ts` type fix @kaishuige ([#2990](https://github.com/Tencent/tdesign-vue-next/pull/2990))
- `Table`: Local data sorting, fix initial sorting invalid issue @chaishi ([#2999](https://github.com/Tencent/tdesign-vue-next/pull/2999))
- `TextArea`: Fix issue where autosize adaptation fails after setting `value` @xiaosansiji ([#3002](https://github.com/Tencent/tdesign-vue-next/pull/3002))
- `Guide`: Button animation appears when switching @zhangpaopao0609 ([#2997](https://github.com/Tencent/tdesign-vue-next/pull/2997))
- `Swiper`: Fix issue where `navigation` slot is invalid @uyarn ([#3003](https://github.com/Tencent/tdesign-vue-next/pull/3003))

### 🚧 Others

- `Dropdown`: Add dropdown menu example with icons @aomnisz ([#2995](https://github.com/Tencent/tdesign-vue-next/pull/2995))
- `Table`: Fix missing sticky header example code in documentation @chaishi ([#2999](https://github.com/Tencent/tdesign-vue-next/pull/2999))

## 🌈 1.3.7 `2023-06-14`

### 🚀 Features

- `Menu`: `Submenu` adds `popupProps` property, allows passing through settings for underlying `Popup` popup properties @xiaosansiji ([#2963](https://github.com/Tencent/tdesign-vue-next/pull/2963))
- `Input`: Enter event no longer prevents event bubbling @uyarn ([#2968](https://github.com/Tencent/tdesign-vue-next/pull/2968))

### 🐞 Bug Fixes

- `Select`:
  - Fix defect where empty string cannot be used as optional value @kaishuige ([#2950](https://github.com/Tencent/tdesign-vue-next/pull/2950))
  - Fix defect where options cannot be selected by keyboard enter operation and filtered options are ignored @uyarn ([#2968](https://github.com/Tencent/tdesign-vue-next/pull/2968))
- `InputNumber`: When initial value is `undefined/null` and `decimalPlaces` exists, no longer perform decimal point correction @chaishi ([#2948](https://github.com/Tencent/tdesign-vue-next/pull/2948))
- `Menu`: Fix issue where popup menu content is not aligned @xiaosansiji ([#2957](https://github.com/Tencent/tdesign-vue-next/pull/2957))
- `Drawer`: After opening drawer, cannot directly press `ESC` to exit, must first click drawer to close @kaishuige ([#2958](https://github.com/Tencent/tdesign-vue-next/pull/2958))
- `Timeline`: Fix defect where `timeline-item` content does not support hot reload @uyarn ([#2965](https://github.com/Tencent/tdesign-vue-next/pull/2965))
- `Table`: Fix abnormal display when using filter function in multi-level header @youlvlv ([#2966](https://github.com/Tencent/tdesign-vue-next/pull/2966))

### 🚧 Others

- `Menu`: Remove submenu `inline` style, change to style class implementation, convenient for adjusting size and spacing through global `Design Token` @xiaosansiji ([#2957](https://github.com/Tencent/tdesign-vue-next/pull/2957))
- `Table`: Fix type error issue of custom filter's `type` in filterable table @youlvlv ([#2964](https://github.com/Tencent/tdesign-vue-next/pull/2964))

## 🌈 1.3.6 `2023-06-07`

### 🚀 Features

- `Menu`: When sidebar navigation menu is collapsed, `Tooltip` displays menu content @xiaosansiji ([#2921](https://github.com/Tencent/tdesign-vue-next/pull/2921))

### 🐞 Bug Fixes

- `Menu`:
  - Fix issue where top navigation menu position is incorrect @xiaosansiji ([#2927](https://github.com/Tencent/tdesign-vue-next/pull/2927))
  - Fix issue where popup menu lacks border style in `theme = dark` mode @xiaosansiji ([#2927](https://github.com/Tencent/tdesign-vue-next/pull/2927))
- `InputNumber`:
  - Fix issue where some decimal numbers cannot be input @chaishi ([#2918](https://github.com/Tencent/tdesign-vue-next/pull/2918))
  - Support default number format decimal point @chaishi ([#2942](https://github.com/Tencent/tdesign-vue-next/pull/2942))
- `Radio`: Fix `label` invalid issue @Aicmortal ([#2919](https://github.com/Tencent/tdesign-vue-next/pull/2919))
- `Select`: Fix issue where option styles are unexpectedly polluted when `options` data contains `className` @PDieE ([#2920](https://github.com/Tencent/tdesign-vue-next/pull/2920))
- `ImageViewer`: Fix file extension loss when downloading image links with parameters @nined9 ([#2936](https://github.com/Tencent/tdesign-vue-next/pull/2936))
- `InputAdornment`: Fix issue in `1.3.5` where fixing empty string caused slot to not render properly @uyarn ([#2944](https://github.com/Tencent/tdesign-vue-next/pull/2944))
- `Table`: When using filter function in multi-level header, cannot display normally @youlvlv ([#2943](https://github.com/Tencent/tdesign-vue-next/pull/2943))

### 🚧 Others

- `Test`: `vitest config` separation and `cypress` upgrade @PengYYYYY ([#2913](https://github.com/Tencent/tdesign-vue-next/pull/2913))

## 🌈 1.3.5 `2023-05-30`

### 🚀 Features

- `TagInput`: Add export of `focus` method @coderbaozi ([#2893](https://github.com/Tencent/tdesign-vue-next/pull/2893))
- `TimePicker`: Do not allow clicking confirm button when there is no selected value @uyarn ([#2898](https://github.com/Tencent/tdesign-vue-next/pull/2898))
- `Cascader`: Options support custom styles @ZekunWu ([#2878](https://github.com/Tencent/tdesign-vue-next/pull/2878))

### 🐞 Bug Fixes

- `Pagination`: Fix abnormal page number value when table content is empty @yanxugong ([#2886](https://github.com/Tencent/tdesign-vue-next/pull/2886))
- `Table`: Fix abnormal display when using filter function in multi-level header @yanxugong ([#2892](https://github.com/Tencent/tdesign-vue-next/pull/2892))
- `Dialog`: When closing `footer` in fullscreen state, still occupies `body` height @ccccpj ([#2897](https://github.com/Tencent/tdesign-vue-next/pull/2897))
- `Backtop`: Fix issue where `visibleHeight` only takes effect once @uyarn ([#2898](https://github.com/Tencent/tdesign-vue-next/pull/2898))
- `Tooltip`: Fix abnormal arrow position style issue in version `1.3.4` @uyarn ([#2898](https://github.com/Tencent/tdesign-vue-next/pull/2898))
- `AutoComplete`: Fix issue where switching `options` between empty and non-empty array causes `triggerElement` to lose focus @PDieE ([#2901](https://github.com/Tencent/tdesign-vue-next/pull/2901))
- `Tree`: Fix issue where parameter is invalid because `Tree` component incorrectly filtered `allowFoldNodeOnFilter` @PDieE ([#2906](https://github.com/Tencent/tdesign-vue-next/pull/2906))
- `InputAdornment`: Fix issue where node is still rendered when `prepend` or `append` is empty string @uyarn ([#2910](https://github.com/Tencent/tdesign-vue-next/pull/2910))
- `ImageViewer`: `closeBtn` rendering abnormality @sinbadmaster ([#2875](https://github.com/Tencent/tdesign-vue-next/pull/2875))
- `Test`: Fix unit test `log` throwing large number of exceptions @PengYYYYY ([#2896](https://github.com/Tencent/tdesign-vue-next/pull/2896))

## 🌈 1.3.4 `2023-05-19`

### 🐞 Bug Fixes

- `Watermark`: Fix `watermark-content` parameter reactivity loss @Lmmmmmm-bb ([#2852](https://github.com/Tencent/tdesign-vue-next/pull/2852))
- `RadioGroup`: Fix slider style not automatically recalculating position and offset when parent element `width` set to `100%` @Julone ([#2854](https://github.com/Tencent/tdesign-vue-next/pull/2854))
- `Message`: Fix defect where wrong message is closed when displaying multiple `Message` simultaneously @qweasdzxcpkh ([#2861](https://github.com/Tencent/tdesign-vue-next/pull/2861))
- `DatePicker`: Fix issue where `TimePicker` cannot be changed when using panel alone @coderbaozi ([#2842](https://github.com/Tencent/tdesign-vue-next/pull/2842))
- `TagInput`: Fix abnormal initial value issue of component @uyarn ([#2864](https://github.com/Tencent/tdesign-vue-next/pull/2864))
- `Textarea`: Fix error issue when `autosize` is `null` @uyarn ([#2864](https://github.com/Tencent/tdesign-vue-next/pull/2864))

### 🚧 Others

- `Image`: Interactive example @liweijie0812 ([#2845](https://github.com/Tencent/tdesign-vue-next/pull/2845))
- `DatePicker`: Update prompt text @nined9 ([#2844](https://github.com/Tencent/tdesign-vue-next/pull/2844))

## 🌈 1.3.3 `2023-05-12`

### 🚀 Features

- `ColorPicker`: Add `size` and `enableMultipleGradient` API @uyarn ([#2803](https://github.com/Tencent/tdesign-vue-next/pull/2803))
- `Upload`: Component supports `uploadPastedFiles` configuration @yanxugong ([#2814](https://github.com/Tencent/tdesign-vue-next/pull/2814))
- `Select`: `onChange` event `context` adds `option` parameter for getting complete content of selected item @uyarn ([#2831](https://github.com/Tencent/tdesign-vue-next/pull/2831))
- `Tree`: `TreeItem` adds `draggable` property, allows some nodes to not be draggable @decadef20 ([#2815](https://github.com/Tencent/tdesign-vue-next/pull/2815))

### 🐞 Bug Fixes

- `Select`:
  - Fix console warning exception in version `1.3.2` @uyarn ([#2809](https://github.com/Tencent/tdesign-vue-next/pull/2809))
  - Limit selectable quantity invalid @AuYuHui ([#2828](https://github.com/Tencent/tdesign-vue-next/pull/2828))
  - Options clickable after exceeding maximum limit @Zz-ZzzZ ([#2829](https://github.com/Tencent/tdesign-vue-next/pull/2829))
  - Issue where `value` is `undefined` when `clearable` @wangyang0210 ([#2678](https://github.com/Tencent/tdesign-vue-next/pull/2678))
- `Popup`:
  - Fix issue where `onScrollToBottom` cannot be triggered in some Windows environments @uyarn ([#2834](https://github.com/Tencent/tdesign-vue-next/pull/2834))
  - Fix error when calling component exposed `close()` @Zz-ZzzZ ([#2838](https://github.com/Tencent/tdesign-vue-next/pull/2838))
- `Table`: After enabling ellipsis `ellipsis` and virtual scrolling, fast scrolling causes console error reading property of `null` @nined9 ([#2799](https://github.com/Tencent/tdesign-vue-next/pull/2799))
- `Image`: Fix `onload` invalid in `nuxt3` environment @liweijie0812 ([#2840](https://github.com/Tencent/tdesign-vue-next/pull/2840))

### 🚧 Others

- `Tree`: Fix issue where data cannot be switched in expand operation `demo` @palmcivet ([#2806](https://github.com/Tencent/tdesign-vue-next/pull/2806))

## 🌈 1.3.2 `2023-04-28`

### 🚀 Features

- `Select`: Support `panelTopContent` usage in scenarios requiring dropdown scrolling such as virtual scrolling, see example for specific usage @uyarn ([#2777](https://github.com/Tencent/tdesign-vue-next/pull/2777))

### 🐞 Bug Fixes

- `DatePicker`:
  - Fix abnormal panel closure on second click @honkinglin ([#2781](https://github.com/Tencent/tdesign-vue-next/pull/2781))
  - Fix `valueType` `validator` validation error @nined9 ([#2757](https://github.com/Tencent/tdesign-vue-next/pull/2757))
- `Select`: @uyarn ([#2777](https://github.com/Tencent/tdesign-vue-next/pull/2777))
  - Fix abnormal `defaultValue` default value issue
  - Fix issue where `inputClass` is not effective in single selection mode
- `Table`:
  - Fix abnormal issue where `requestAnimationFrame` is still executed once after `Unmounted` when canceling table footer sticky @nined9 ([#2745](https://github.com/Tencent/tdesign-vue-next/pull/2745))
  - Fix abnormal error when setting fixed row position information when tr does not exist @nined9 ([#2760](https://github.com/Tencent/tdesign-vue-next/pull/2760))
- `Pagination`: Fix defect where content is not re-rendered when switching languages @uyarn ([#2775](https://github.com/Tencent/tdesign-vue-next/pull/2775))
- `Link`: Form setting disable not working @liweijie0812 ([#2783](https://github.com/Tencent/tdesign-vue-next/pull/2783))
- `Input`: Fix issue where component border is still displayed when `input` component `type = hidden` @PengYYYYY ([#2776](https://github.com/Tencent/tdesign-vue-next/pull/2776))

### 🚧 Others

- `Datepicker`: Fix example code error @honkinglin ([#2761](https://github.com/Tencent/tdesign-vue-next/pull/2761))

## 🌈 1.3.1 `2023-04-21`

### 🚀 Features

- `Theme`: Theme generator upgrade to `v1` version @uyarn ([#2747](https://github.com/Tencent/tdesign-vue-next/pull/2747))

### 🐞 Bug Fixes

- `Popup`: Fix issue where `popper` is still displayed in the top left corner of page when trigger element is hidden @nined9 ([#2713](https://github.com/Tencent/tdesign-vue-next/pull/2713))
- `Select`: Fix issue where multiple selection options cannot be selected when switching from virtual scrolling to normal mode due to multiple click triggers @uyarn ([#2734](https://github.com/Tencent/tdesign-vue-next/pull/2734))
- `Image`: Fix `loading` issue in `SSR` environment @liweijie0812 ([#2738](https://github.com/Tencent/tdesign-vue-next/pull/2738))
- `DatePicker`: Support `onPresetClick` event @honkinglin ([#2743](https://github.com/Tencent/tdesign-vue-next/pull/2743))
- `StickyTool`: Fix issue where `StickyItem` does not render properly when imported separately @uyarn ([#2751](https://github.com/Tencent/tdesign-vue-next/pull/2751))
- `ColorPicker`: Fix defect where input cannot modify gradient point color in `hex` and `rgb` modes under gradient mode @uyarn ([#2751](https://github.com/Tencent/tdesign-vue-next/pull/2751))
- `DatePicker`: Fix `valueType` parameter validation error
- `Icon`: Fix issue where `manifest` unified entry export `esm` module, documentation not updated in time @Layouwen ([#2739](https://github.com/Tencent/tdesign-vue-next/pull/2739))

### 🚧 Others

- `Select`: `usage bordered` property deprecated and removed @liweijie0812 ([#2723](https://github.com/Tencent/tdesign-vue-next/pull/2723))
- `Nuxt3`: Add `nuxt3` usage documentation @liweijie0812 ([#2726](https://github.com/Tencent/tdesign-vue-next/pull/2726))

## 🌈 1.3.0 `2023-04-13`

### 🚀 Features

- `BackTop`: Add `BackTop` component @shinyina ([#2665](https://github.com/Tencent/tdesign-vue-next/pull/2665))
- `StickyTool`: Add `StickyTool` component @ZekunWu ([#2517](https://github.com/Tencent/tdesign-vue-next/pull/2517))
- `RadioGroup`: `options.value` supports `boolean` @liweijie0812 ([#2659](https://github.com/Tencent/tdesign-vue-next/pull/2659))
- `Local`: Add Traditional Chinese configuration package @chaishi ([#2685](https://github.com/Tencent/tdesign-vue-next/pull/2685))
- `Select`: `value` supports `boolean` @liweijie0812 ([#2694](https://github.com/Tencent/tdesign-vue-next/pull/2694))

### 🐞 Bug Fixes

- `Table`:
  - Column width adjustment feature, fix issue where drag adjustment column width icon and auxiliary line are still displayed even when `resizable=false` @chaishi ([#2715](https://github.com/Tencent/tdesign-vue-next/pull/2715))
  - Column width adjustment feature, fix issue where column width cannot be adjusted normally after dragging any column width to make table horizontal scrollbar disappear, i.e., support `resize.minWidth` @chaishi ([#2715](https://github.com/Tencent/tdesign-vue-next/pull/2715))
  - Column width adjustment feature, fix console error when clicking child header after enabling multi-level header @chaishi ([#2715](https://github.com/Tencent/tdesign-vue-next/pull/2715))
- `Select`:
  - Fix issue where label is not updated when option with duplicate `value` changes @uyarn ([#2687](https://github.com/Tencent/tdesign-vue-next/pull/2687))
  - Fix defect where clicking edge area of multiple selection option does not trigger selection @uyarn ([#2687](https://github.com/Tencent/tdesign-vue-next/pull/2687))
- `RadioGroup`: Option width cannot be dynamically updated, causing style error, text overflow @ZTH520 ([#2681](https://github.com/Tencent/tdesign-vue-next/pull/2681))
- `Tooltip`: Fix not displaying tooltip when `content` is empty string or empty slot @PengYYYYY ([#2653](https://github.com/Tencent/tdesign-vue-next/pull/2653))
- `Tree`: Fix issue where clicking `label` triggers selection when lazy loading child nodes @uyarn ([#2663](https://github.com/Tencent/tdesign-vue-next/pull/2663))
- `InputAdornment`: Fix missing `class` name issue with `slot` method @ccccpj ([#2656](https://github.com/Tencent/tdesign-vue-next/pull/2656))
- `InputNumber`: Fix abnormal issue in some boundary scenarios when decimal place operation ends with `0` @uyarn ([#2668](https://github.com/Tencent/tdesign-vue-next/pull/2668))
- `TreeSelect`: Fix component not re-rendering after bound `data` data update @algerkong ([#2683](https://github.com/Tencent/tdesign-vue-next/pull/2683))
- `DatePicker`: Fix `DatePicker`'s `prefixIcon` still passes through `prefixIcon` function when not passed, causing unexpected rendering @dexterBo ([#2658](https://github.com/Tencent/tdesign-vue-next/pull/2658))
- `Dropdown`: Fix issue where dropdown menu configured `template`'s `content` or `prefixIcon` slot is not rendered @nined9 ([#2696](https://github.com/Tencent/tdesign-vue-next/pull/2696))

### 🚧 Others

- `Docs`: Optimize contribution guide and test guide @wangyang0210 ([#2706](https://github.com/Tencent/tdesign-vue-next/pull/2706))
- `Loading`: Add `v-loading` example code @uyarn ([#2714](https://github.com/Tencent/tdesign-vue-next/pull/2714))
- `Dialog`: Add `slot` related instructions and example code @Layouwen ([#2708](https://github.com/Tencent/tdesign-vue-next/pull/2708))

## 🌈 1.2.3 `2023-03-30`

### 🚀 Features

- `Table`:
  - Filter feature, support passing through property `column.filter.props.onChange` @chaishi ([#2623](https://github.com/Tencent/tdesign-vue-next/pull/2623))
  - Support setting `filterRow=null` to hide filter result row @chaishi ([#2623](https://github.com/Tencent/tdesign-vue-next/pull/2623))
- `Popup`: Add `close()` instance method @ikeq ([#2617](https://github.com/Tencent/tdesign-vue-next/pull/2617))

### 🐞 Bug Fixes

- `Table`: @chaishi ([#2636](https://github.com/Tencent/tdesign-vue-next/pull/2636))
  - Fix `document` error in `SSR` environment
  - Fix component instance method type issue
- `Guide`: Resolve `popup` tooltip not updating in overlapping situations @zhangpaopao0609 ([#2605](https://github.com/Tencent/tdesign-vue-next/pull/2605))
- `Swiper`: Fix carousel switching issue @btea ([#2614](https://github.com/Tencent/tdesign-vue-next/pull/2614))
- `Popup`: Fix error when used in stacked manner @ikeq ([#2617](https://github.com/Tencent/tdesign-vue-next/pull/2617))
- `Select`: Fix abnormal dropdown list display when using `filterable` with custom dropdown options @Lmmmmmm-bb ([#2619](https://github.com/Tencent/tdesign-vue-next/pull/2619))
- `TimePicker`: Fix gradually misaligned scrolling issue when using `px to rem` plugin @SadWood ([#2627](https://github.com/Tencent/tdesign-vue-next/pull/2627))
- `Loading`: Fix issue where using `loadingplugin` has no `loading` effect @beerui ([#2628](https://github.com/Tencent/tdesign-vue-next/pull/2628))
- `TagInput`: Fix delete event and Chinese input event issues @chiyu1996 ([#2631](https://github.com/Tencent/tdesign-vue-next/pull/2631))
- `DatePicker`: Fix abnormal function when `format` is `12` hour system @uyarn ([#2632](https://github.com/Tencent/tdesign-vue-next/pull/2632))
- `Alert`: Fix centering and font size issues when close button is text @Wen1kang @uyarn ([#2632](https://github.com/Tencent/tdesign-vue-next/pull/2632))
- `InputNumber`: Fix issue where clearing value with `max` value, `blur` automatically fills `max` value @Lmmmmmm-bb ([#2620](https://github.com/Tencent/tdesign-vue-next/pull/2620))
- `Menu`: Fix issue where all multi-level submenus disappear when expanding for first time after collapsing multi-level menu @Ericleungs ([#2634](https://github.com/Tencent/tdesign-vue-next/pull/2634))

### 🚧 Others

- `Form`: Update `Form` documentation, correct `telnumber rule` description @xiaosansiji ([#2606](https://github.com/Tencent/tdesign-vue-next/pull/2606))
- `Table`: Update component instance method documentation @chaishi ([#2623](https://github.com/Tencent/tdesign-vue-next/pull/2623))

## 🌈 1.2.2 `2023-03-22`

### 🚀 Features

- `Table`: @chaishi ([#2590](https://github.com/Tencent/tdesign-vue-next/pull/2590))
  - Support using `filterIcon` to display different filter icons for different columns
  - Support horizontal scrolling to fixed columns
- `Tabs`: Tab options can be configured to prohibit dragging @liweijie0812 ([#2457](https://github.com/Tencent/tdesign-vue-next/pull/2457))
- `TimePicker`: Support `size` property @uyarn ([#2597](https://github.com/Tencent/tdesign-vue-next/pull/2597))

### 🐞 Bug Fixes

- `Table`:
  - Single row selection feature, fix issue where `allowUncheck: false` is invalid @chaishi ([#2590](https://github.com/Tencent/tdesign-vue-next/pull/2590))
  - Fix `lazyload` reset `bug` @yanxugong ([#2580](https://github.com/Tencent/tdesign-vue-next/pull/2580))
  - Fix `getSortIcon is not a function` error in webpack @chaishi ([#2592](https://github.com/Tencent/tdesign-vue-next/pull/2592))
- `TreeSelect`:
  - Fix tree selection component displaying two `Tips` when inside table component @chaishi ([#2590](https://github.com/Tencent/tdesign-vue-next/pull/2590))
  - Fix error when initial value is empty after version `1.2.0` @uyarn ([#2597](https://github.com/Tencent/tdesign-vue-next/pull/2597))
- `Dropdown`: Support `v-for` rendering dropdown options, support `v-for` mixed with regular slots @uyarn ([#2594](https://github.com/Tencent/tdesign-vue-next/pull/2594))
- `Menu`: Fix submenu in `normal` mode being empty after re-expanding @Ericleungs ([#2589](https://github.com/Tencent/tdesign-vue-next/pull/2589))

## 🌈 1.2.1 `2023-03-17`

### 🐞 Bug Fixes

- `Form`: Fix issue where form cannot be submitted when using `scrollToFirstError` property in complex data structures @k1nz ([#2572](https://github.com/Tencent/tdesign-vue-next/pull/2572))
- `Dropdown`: Fix console error caused by undefined event callback @uyarn ([#2570](https://github.com/Tencent/tdesign-vue-next/pull/2570))
- `Nuxt`: Fix `tooltip` and `pagination` component errors in `Nuxt3` @PengYYYYY ([#2575](https://github.com/Tencent/tdesign-vue-next/pull/2575))
- `ConfigProvider`: Fix component adding empty `div` tag at outermost level ([#2573](https://github.com/Tencent/tdesign-vue-next/pull/2573))
- `Popup`: Optimize `popup` nesting logic @ikeq ([#2514](https://github.com/Tencent/tdesign-vue-next/pull/2514))

## 🌈 1.2.0 `2023-03-15`

### 🚀 Features

- `Table`: @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
  - Column width adjustment feature, update column width adjustment rule to: When column width is small and does not exceed, column width adjustment affects current column and adjacent column; When column width exceeds with horizontal scrollbar, column width adjustment only affects current column and total column width
  - Editable cell (row) feature, support real-time validation when data changes in edit mode, `col.edit.validateTrigger`
  - Only when fixed columns exist, class names `.t-table__content--scrollable-to-left` and `.t-table__content--scrollable-to-right` appear
  - Drag feature, support disabling fixed columns from being dragged to adjust order
- `DatePicker`:
  - Support `size` property @honkinglin ([#2553](https://github.com/Tencent/tdesign-vue-next/pull/2553))
  - Support `defaultTime` @honkinglin ([#2525](https://github.com/Tencent/tdesign-vue-next/pull/2525))
- `InputNumber`: Support thousand separator paste @uyarn ([#2563](https://github.com/Tencent/tdesign-vue-next/pull/2563))
- `Upload`: `theme=file-input` does not display clear button on hover when file is empty @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))

### 🐞 Bug Fixes

- `Table`:
  - Column width adjustment feature, fix column width adjustment issue in `Dialog` @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
  - `EnhancedTable` filter feature, fix `shallowRef` warning issue @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
  - Editable cell (row) feature, fix issue where input box enter triggers Form's submit event @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
  - Editable cell, fix issue where dropdown selection components still trigger edit state exit when data changes even when `abortEditOnEvent` does not include `onChange` @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
- `Dialog`:
  - Fix error when closing dialog with both `draggable` and `destroyOnClose` set in `modeless` @PengYYYYY ([#2550](https://github.com/Tencent/tdesign-vue-next/pull/2550))
  - Fix dialog `confirm-on-enter` event still triggering when input method is invoked @PengYYYYY ([#2550](https://github.com/Tencent/tdesign-vue-next/pull/2550))
- `Textarea`:
  - Fix issue where height cannot be adjusted after setting maximum length @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
  - Fix style issue after getting focus @tiny-dust ([#1176](https://github.com/Tencenttdesign-common/pull/1176))
- `Select`: Fix defect where scroll monitoring is not triggered when switching virtual scrolling, causing scroll to not update data @uyarn ([#2506](https://github.com/Tencent/tdesign-vue-next/pull/2506))
- `Badge`: Fix badge incorrect behavior @Aicmortal ([#2504](https://github.com/Tencent/tdesign-vue-next/pull/2504))
- `DatePicker`: Fix issue displaying current month when month is `0` @honkinglin ([#2503](https://github.com/Tencent/tdesign-vue-next/pull/2503))
- `Upload`: Fix `method` invalid issue @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
- `Dropdown`: Fix component abnormality caused by using `popupProps.on-visible-change` syntax @uyarn ([#2545](https://github.com/Tencent/tdesign-vue-next/pull/2545))
- `Progress`: Fix `trackColor` configured color value having no effect @PengYYYYY ([#2550](https://github.com/Tencent/tdesign-vue-next/pull/2550))
- `SelectInput`: Fix incorrect position of SelectInput `valueDisplay` and `label` slot @uyarn ([#2549](https://github.com/Tencent/tdesign-vue-next/pull/2549))
- `DateRangePickerPanel`: Component does not actually get value when processing year, causing it to find smallest/largest date item regardless of whether in same year @Ericleungs ([#2555](https://github.com/Tencent/tdesign-vue-next/pull/2555))
- `Popconfirm`: Fix `context.trigger` in `visible-change` event not carrying identifier in `confirm` event @PengYYYYY ([#2560](https://github.com/Tencent/tdesign-vue-next/pull/2560))

### 🚧 Others

- `Table`: Fix documentation `rowClassName` description issue @chaishi ([#2515](https://github.com/Tencent/tdesign-vue-next/pull/2515))
- `Watermark`: Fix `live demo` @uyarn ([#2520](https://github.com/Tencent/tdesign-vue-next/pull/2520))

## 🌈 1.1.1 `2023-03-02`

### 🐞 Bug Fixes

- `Popup`: Fix `popup` `trigger` empty error @Aicmortal ([#2499](https://github.com/Tencent/tdesign-vue-next/pull/2499))
- `Select`: Fix remote search switching between normal rendering and virtual scrolling @uyarn ([#2496](https://github.com/Tencent/tdesign-vue-next/pull/2496))
- `Textarea`: Fix `textarea` style issue in version `1.1.0` @uyarn ([#2496](https://github.com/Tencent/tdesign-vue-next/pull/2496))

## 🌈 1.1.0 `2023-03-02`

### 🚀 Features

- `Image`: Image component supports special format addresses `.avif` and `.webp` @chaishi ([#2463](https://github.com/Tencent/tdesign-vue-next/pull/2463))
- `ConfigProvider`: Add `Image` global configuration `globalConfig.image.replaceImageSrc` for uniformly replacing image addresses @chaishi ([#2463](https://github.com/Tencent/tdesign-vue-next/pull/2463))
- `SelectInput`: `collapsedItems.count` meaning corrected to number of collapsed tags @chaishi ([#2447](https://github.com/Tencent/tdesign-vue-next/pull/2447))
- `Types`: Add export of common `types` file @PengYYYYY ([#2490](https://github.com/Tencent/tdesign-vue-next/pull/2490))

### 🐞 Bug Fixes

- `Dialog`:
  - Fix issue where `confirmBtnTheme` configured under `config-provider` is invalid @uyarn ([#2474](https://github.com/Tencent/tdesign-vue-next/pull/2474))
  - Fix focus acquisition issue after `dialog` opens @PengYYYYY ([#2491](https://github.com/Tencent/tdesign-vue-next/pull/2491))
- `Loading`: Fix property passthrough issue @Aicmortal ([#2442](https://github.com/Tencent/tdesign-vue-next/pull/2442))
- `Upload`: Fix issue where disabled state of form has no effect on `upload` component @yusongh ([#2472](https://github.com/Tencent/tdesign-vue-next/pull/2472))
- `Textarea`: Resolve issue where `textarea` character limit text covers text content @duanbaosheng ([#2462](https://github.com/Tencent/tdesign-vue-next/pull/2462))
- `Menu`: Style issue after `menu-item` sets href property @tiny-dust ([#2458](https://github.com/Tencent/tdesign-vue-next/pull/2458))
- `Teleport`: Fix components using `Teleport` unable to mount to current component internal element node

### 🚧 Others

- `Space`: Output complete test cases @chaishi ([#2446](https://github.com/Tencent/tdesign-vue-next/pull/2446))
- `Site`: Fix test badge no data display @PengYYYYY ([#2490](https://github.com/Tencent/tdesign-vue-next/pull/2490))

## 🌈 1.0.9 `2023-02-21`

### 🚀 Features

- `Upload`: @chaishi ([#2418](https://github.com/Tencent/tdesign-vue-next/pull/2418))
  - Draggable single image/single file upload supports using `fileListDisplay` to customize file information content
  - When uploading multiple files in one request, remove duplicate parameter `file`, keep `file[0]` `file[1]`, and add parameter `length` to indicate the number of files uploaded this time
  - `onError/onSuccess/onProgress` add key event parameter `XMLHttpRequest` for getting more detailed information about upload request
  - `tips` supports slot, supports function
  - Add upload request timeout will also execute `onError`
  - Support event `onCancelUpload`
  - Support `mockProgressDuration` for setting mock upload progress interval time, larger for large files, smaller for small files
- `Dialog`: Confirm button theme no longer follows theme change @xiaosansiji ([#2434](https://github.com/Tencent/tdesign-vue-next/pull/2434))

### 🐞 Bug Fixes

- `Upload`: @chaishi ([#2418](https://github.com/Tencent/tdesign-vue-next/pull/2418))
  - Fix incorrect second parameter `currentSelectedFiles` of `onSelectChange` event
  - Fix issue where `onChange` event is still triggered even when `beforeUpload` function all return `false` in `autoUpload=false` scenario
  - Fix parameter empty issue when `data` is function, supplement parameter `files`
  - Fix issue where `fileListDisplay` cannot customize image list when `theme=image-flow`
  - Fix issue where change event is still triggered when file quantity exceeds `max` and there are no more files to upload
  - Fix issue where `abridgeName` is invalid when `theme=file` or `theme=image-flow`
  - Fix issue where first parameter of change event loses file.url when `theme=image-flow` and `autoUpload=false`
  - Fix issue where second parameter `file` of `change` event in non-automatic upload scenario is not current file
  - Fix various slot and event invalid issues
- `Nuxt`: Fix compilation error in `nuxt` @PengYYYYY ([#2417](https://github.com/Tencent/tdesign-vue-next/pull/2417))
- `Dialog`: Fix warning for `class` property @Aicmortal ([#2424](https://github.com/Tencent/tdesign-vue-next/pull/2424))
- `Swiper`: Fix `swiper` component `v-model:current`, `current` value not changing with carousel @Zzongke ([#2427](https://github.com/Tencent/tdesign-vue-next/pull/2427))
- `SelectInput`: Fix issue where `SelectInput` and input-based components built on it (`Select` / `Cascader` / `TreeSelect`) cannot completely clear by backspace in single selection input mode and series of issues caused by it @uyarn ([#2429](https://github.com/Tencent/tdesign-vue-next/pull/2429))
- `Drawer`: Fix scrollbar detection issue @honkinglin ([#2438](https://github.com/Tencent/tdesign-vue-next/pull/2438))

### 🚧 Others

- `Upload`: Output complete test cases (135), average coverage reaches `95%+` @chaishi ([#2418](https://github.com/Tencent/tdesign-vue-next/pull/2418))

## 🌈 1.0.8 `2023-02-17`

### 🚀 Features

- `Timeline`: @chaishi ([#2395](https://github.com/Tencent/tdesign-vue-next/pull/2395))
  - Always keep structure `t-timeline-item__dot-content` present
  - Support using slot and property function `label` to customize time text
- `Avatar`: @chaishi ([#2404](https://github.com/Tencent/tdesign-vue-next/pull/2404))
  - Load failure event adds parameter `({ e: Event })` for getting detailed information
  - Add `content/default` for customizing content through `JSX` function
  - Add `imageProps` for passing through all `Image` component properties
- `AvatarGroup`: The last `Avatar` beyond ellipsis adds class name `t-avatar__collapse` to distinguish from other elements @chaishi ([#2404](https://github.com/Tencent/tdesign-vue-next/pull/2404))

### 🐞 Bug Fixes

- `Dialog`: Fix issue where updating `className` deletes component's own class name when called via `Plugin` @Aicmortal ([#2386](https://github.com/Tencent/tdesign-vue-next/pull/2386))
- `Timeline`: Fix issue where `TimelineItem.labelAlign` priority is not higher than `Timeline.labelAlign` @chaishi ([#2395](https://github.com/Tencent/tdesign-vue-next/pull/2395))
- `Cascader`: Fix `options` not re-rendering when changed @PengYYYYY ([#2399](https://github.com/Tencent/tdesign-vue-next/pull/2399))
- `Input`: Fix incorrect length calculation when value is `null` @chaishi ([#2402](https://github.com/Tencent/tdesign-vue-next/pull/2402))
- `RangeInput`: Fix icon size display issue @honkinglin ([#2406](https://github.com/Tencent/tdesign-vue-next/pull/2406))
- `TagInput`: Fix component adding `blur` behavior causing `Select` / `Cascader` / `TreeSelect` unable to filter multiple selection @uyarn ([#2407](https://github.com/Tencent/tdesign-vue-next/pull/2407))
- `Slider`: Fix `tooltip` not following hand when quickly sliding slider @AuYuHui ([#2408](https://github.com/Tencent/tdesign-vue-next/pull/2408))
- `Guide`: Guide box content supports string @zhangpaopao0609 ([#2414](https://github.com/Tencent/tdesign-vue-next/pull/2414))

### 🚧 Others

- `Code`: Use `lodash` utility functions to replace native methods @Simon-He95 ([#2380](https://github.com/Tencent/tdesign-vue-next/pull/2380))
- `Drawer`: Fix event error in `drawer` example @Aicmortal ([#2386](https://github.com/Tencent/tdesign-vue-next/pull/2386))
- `Affix`: Optimize style setting performance @Simon-He95 ([#2394](https://github.com/Tencent/tdesign-vue-next/pull/2394))
- `Timeline`: Output complete test cases @chaishi ([#2395](https://github.com/Tencent/tdesign-vue-next/pull/2395))
- `Calendar`: Optimize naming conventions @Simon-He95 ([#2398](https://github.com/Tencent/tdesign-vue-next/pull/2398))
- `Checkbox`: Code structure optimization @Simon-He95 ([#2403](https://github.com/Tencent/tdesign-vue-next/pull/2403))

## 🌈 1.0.7 `2023-02-15`

### 🚀 Features

- `TagInput`: @chaishi ([#2357](https://github.com/Tencent/tdesign-vue-next/pull/2357))
  - When losing focus, clear text content that has not become tags, and `inputValue` in `onBlur` event parameter becomes `''`
  - Support slot `suffix`
  - Tag deletion timing changes from `onKeyup` to `onKeydown` for faster response
  - Support `onClick` event
- `Guide`: @chaishi ([#2363](https://github.com/Tencent/tdesign-vue-next/pull/2363))
  - Support `title/content/body/highlightContent` and other content customization through slots, also supports property functions
  - Support `popupProps.overlayInnerClassName` to define step popup content
- `Select`: @uyarn ([#2388](https://github.com/Tencent/tdesign-vue-next/pull/2388))
  - Add `suffix`, `suffixIcon`, `autofocus` and other APIs
  - `Option` adds `title` to support custom `hover` display content
- `Dropdown`: `submenu` level structure adjustment, add layer `t-dropdown__submenu-wrapper` @uyarn ([#2370](https://github.com/Tencent/tdesign-vue-next/pull/2370))
- `Form`: Support exporting `FormRules` data type @chaishi ([#2378](https://github.com/Tencent/tdesign-vue-next/pull/2378))
- `Popup`: Add `popperOptions` and `onScrollToBottom` event @uyarn ([#2388](https://github.com/Tencent/tdesign-vue-next/pull/2388))

### 🐞 Bug Fixes

- `TagInput`: Fix issue where onEnter event is not triggered when input content is empty @chaishi ([#2357](https://github.com/Tencent/tdesign-vue-next/pull/2357))
- `Dropdown`: Fix abnormal position of multi-layer ultra-long menu @uyarn ([#2370](https://github.com/Tencent/tdesign-vue-next/pull/2370))
- `SelectInput`: Fix `defaultInputValue` invalid issue @chaishi ([#2373](https://github.com/Tencent/tdesign-vue-next/pull/2373))
- `Table`: Fix `column.edit.on.onChange` invalid error @chaishi ([#2374](https://github.com/Tencent/tdesign-vue-next/pull/2374))
- `Guide`: Optimize container style when customizing message box @zhangpaopao0609 ([#2371](https://github.com/Tencent/tdesign-vue-next/pull/2371))
- `Anchor`: Fix unexpected event registration when component unmounts @tjstyx ([#2387](https://github.com/Tencent/tdesign-vue-next/pull/2387))
- `Tree`: Fix mouse expected behavior style when dragging tree @PengYYYYY ([#2390](https://github.com/Tencent/tdesign-vue-next/pull/2390))

### 🚧 Others

- `TagInput`: Output complete test cases @chaishi ([#2357](https://github.com/Tencent/tdesign-vue-next/pull/2357))
- `Guide`: Output complete test cases @chaishi ([#2363](https://github.com/Tencent/tdesign-vue-next/pull/2363))
- `Select`: Add scroll loading option example code @uyarn ([#2388](https://github.com/Tencent/tdesign-vue-next/pull/2388))
- `Lint`: Add `lint` cache @Simon-He95 ([#2376](https://github.com/Tencent/tdesign-vue-next/pull/2376))

## 🌈 1.0.6 `2023-02-07`

### 🚀 Features

- `Image`: @chaishi ([#2342](https://github.com/Tencent/tdesign-vue-next/pull/2342))
  - Chinese text inside component supports global language configuration, can be configured to English, Japanese, any text
  - `onLoad/onError` and other events add event parameter `{ e: Event }`
  - Support `placeholder` using slot or function to customize image placeholder content
  - Support `loading` using slot or function to customize image loading state content
  - Support `error` using slot or function to customize image loading failure content

### 🐞 Bug Fixes

- `Tag`: @chaishi ([#2349](https://github.com/Tencent/tdesign-vue-next/pull/2349))
  - Fix close icon still displayed in disabled state
  - Fix missing `title` property for overflow ellipsis feature
  - Fix issue where `maxWidth` does not support width with units
  - Remove redundant class name of Tag component `.t-tag--text` element, and non-essential class name `.t-size-m`
- `Table`:
  - Fix slot `cell-empty-content` invalid issue (`cellEmptyContent` has always been valid) @chaishi ([#2319](https://github.com/Tencent/tdesign-vue-next/pull/2319))
  - Fix type errors for `headerAffixedTop`, `footerAffixedBottom`, `filterValue` @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Form`:
  - Fix issue where validation cannot be triggered when `FormItem.name` and `FormItem.rules` change @chaishi ([#2346](https://github.com/Tencent/tdesign-vue-next/pull/2346))
  - Fix possible type issues with value syntax sugar for form components @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Image`:
  - Fix component `error`, `overlayContent` field type error @PengYYYYY ([#2328](https://github.com/Tencent/tdesign-vue-next/pull/2328))
  - Fix missing necessary icons for image loading and image loading failure @chaishi ([#2342](https://github.com/Tencent/tdesign-vue-next/pull/2342))
- `Dialog`: Fix confirm button `theme` value issue, fix unit test warning @PengYYYYY ([#2320](https://github.com/Tencent/tdesign-vue-next/pull/2320))
- `Watermark`: Fix error when using `watermark` component in `unplugin` mode @uyarn ([#2329](https://github.com/Tencent/tdesign-vue-next/pull/2329))
- `Loading`: When property `loading=false`, do not allow any loading component related elements @chaishi ([#2319](https://github.com/Tencent/tdesign-vue-next/pull/2319))
- `Steps`: Fix example style issue @Wen1kang ([#2330](https://github.com/Tencent/tdesign-vue-next/pull/2330))
- `Affix`: Fix error when running in `nuxt` @uyarn ([#2341](https://github.com/Tencent/tdesign-vue-next/pull/2341))
- `Pagination`: Fix error when running in `nuxt` @uyarn ([#2341](https://github.com/Tencent/tdesign-vue-next/pull/2341))
- `InputNumber`: Fix issue where second digit after decimal point cannot be input if it is `0` @chaishi ([#2344](https://github.com/Tencent/tdesign-vue-next/pull/2344))
- `Avatar`: Fix `size` dynamic change invalid issue @PengYYYYY ([#2340](https://github.com/Tencent/tdesign-vue-next/pull/2340))
- `Calendar`: Fix `controllerConfig` product type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Drawer`: Fix `cancelBtn`, `confirmBtn` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Popconfirm`: Fix `cancelBtn`, `confirmBtn` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Slider`: Fix `InputNumberProps` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Textarea`: Fix `autosize` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Select`: Fix `options` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `BreadCrumb`: Fix `BreadCrumbItem` `to` type issue @uyarn ([#2352](https://github.com/Tencent/tdesign-vue-next/pull/2352))
- `Dropdown`: Fix `dropdown content` support `function` type @hkaikai ([#2354](https://github.com/Tencent/tdesign-vue-next/pull/2354))

### 🚧 Others

- `Image`:
  - Fix unit test warning @PengYYYYY ([#2320](https://github.com/Tencent/tdesign-vue-next/pull/2320))
  - Output complete test cases @chaishi ([#2342](https://github.com/Tencent/tdesign-vue-next/pull/2342))
- `Calendar`: Fix unit test warning @PengYYYYY ([#2320](https://github.com/Tencent/tdesign-vue-next/pull/2320))
- `SelectInput`: Fix unit test warning @PengYYYYY ([#2320](https://github.com/Tencent/tdesign-vue-next/pull/2320))
- `Popup`: Fix unit test warning @PengYYYYY ([#2320](https://github.com/Tencent/tdesign-vue-next/pull/2320))
- `Rate`: Supplement `rate` unit test @whitexie ([#2336](https://github.com/Tencent/tdesign-vue-next/pull/2336))
- `Tag`: Add more test cases @chaishi ([#2349](https://github.com/Tencent/tdesign-vue-next/pull/2349))

## 🌈 1.0.5 `2023-01-31`

### 🚀 Features

- `ColorPicker`: Trigger color value and `onChange` change when switching between solid color and gradient mode @uyarn ([#2305](https://github.com/Tencent/tdesign-vue-next/pull/2305))

### 🐞 Bug Fixes

- `Input`: Fix cursor jumping when using `format` property @Lmmmmmm-bb ([#2289](https://github.com/Tencent/tdesign-vue-next/pull/2289))
- `Table`:
  - Editable cell, fix issue where cannot exit edit state @chaishi ([#2303](https://github.com/Tencent/tdesign-vue-next/pull/2303))
  - Fix warning issue in all scenarios caused by `useResizeObserver` being overwritten @chaishi ([#2303](https://github.com/Tencent/tdesign-vue-next/pull/2303))
- `Tooltip`: Fix `Props` overriding slot issue @Aicmortal ([#2308](https://github.com/Tencent/tdesign-vue-next/pull/2308))
- `DatePicker`: Fix `dayjs` internationalization setting issue @honkinglin ([#2314](https://github.com/Tencent/tdesign-vue-next/pull/2314))
- `Notification`: Fix issue where `css` style is not included when importing `NotifyPlugin` separately @pengYYYYY ([#2316](https://github.com/Tencent/tdesign-vue-next/pull/2316))

### 🚧 Others

- `Transfer`: Fix `tree` code example @Lmmmmmm-bb ([#2300](https://github.com/Tencent/tdesign-vue-next/pull/2300))
- `SelectInput`: Supplement unit test @whitexie ([#2291](https://github.com/Tencent/tdesign-vue-next/pull/2291))

## 🌈 1.0.4 `2023-01-18`

### 🚀 Features

- `Input`: @chaishi ([#2275](https://github.com/Tencent/tdesign-vue-next/pull/2275))
  - `change` event adds `trigger` parameter to indicate the scenario that triggered this data change
  - Remove non-essential class name `t-is-default`
  - Add `click` click event

### 🐞 Bug Fixes

- `Cascader`: Fix inability to use `0` as `value` @AuYuHui ([#2273](https://github.com/Tencent/tdesign-vue-next/pull/2273))
- `Input`: Fix issue where cannot delete when initial value length exceeds `maxlength` @chaishi ([#2275](https://github.com/Tencent/tdesign-vue-next/pull/2275))
- `AutoComplete`: Fix issue where keyboard event cannot select up and down on initial focus @chaishi ([#2275](https://github.com/Tencent/tdesign-vue-next/pull/2275))
- `Select`: Dynamic switching of `valueType` or `multiple` causes component to fail @zybzzc ([#2276](https://github.com/Tencent/tdesign-vue-next/pull/2276))
- `Popup`: Fix incorrect `popper` position when `trigger` element changes @zybzzc ([#2277](https://github.com/Tencent/tdesign-vue-next/pull/2277))
- `TimePicker`: Fix issue where `TimePickerPanel` is not automatically registered @uyarn ([#2283](https://github.com/Tencent/tdesign-vue-next/pull/2283))
- `Loading`: Fix `loading` shaking issue in some browsers @yusongh ([#2244](https://github.com/Tencent/tdesign-vue-next/pull/2244))
- `SelectInput`: Fix issue where `onPopupVisibleChange` event is repeatedly triggered when dropdown popup state has not changed @xiaosansiji ([#2284](https://github.com/Tencent/tdesign-vue-next/pull/2284))
- `Tree`: Fix node's `checkable: false` not working @pengYYYYY ([#2286](https://github.com/Tencent/tdesign-vue-next/pull/2286))

### 🚧 Others

- `Input`: Update documentation, output complete test cases, coverage reaches `98.11%` @chaishi ([#2275](https://github.com/Tencent/tdesign-vue-next/pull/2275))
- `Card`: Fix unclickable code in example with actions @AuYuHui ([#2273](https://github.com/Tencent/tdesign-vue-next/pull/2273))
- `AutoComplete`: Add keyboard event test case detection, test coverage reaches `98.47%` @chaishi ([#2275](https://github.com/Tencent/tdesign-vue-next/pull/2275))
- `Select`: Supplement unit test @zybzzc ([#2276](https://github.com/Tencent/tdesign-vue-next/pull/2276))
- `Card`: Fix unclickable code in example with actions @AuYuHui ([#2273](https://github.com/Tencent/tdesign-vue-next/pull/2273))
- `Select`: Supplement unit test @zybzzc ([#2276](https://github.com/Tencent/tdesign-vue-next/pull/2276))

## 🌈 1.0.3 `2023-01-12`

### 🚀 Features

- `Table`: @chaishi ([#2256](https://github.com/Tencent/tdesign-vue-next/pull/2256))
  - Editable cell, support using `col.edit.on` to pass through component events
  - Editable cell, support using `validateTableData` to validate cells in edit state
  - Cell value cellValue is no longer destructured
  - Add `attach` for uniformly setting mount element for overflow ellipsis popup, filter dropdown, etc. Such as: `attach={() => document.body}`
- `Radio`: Support keyboard events (`tab` key to switch options, `enter` key to select) @chaishi ([#2241](https://github.com/Tencent/tdesign-vue-next/pull/2241))
- `RadioGroup`: Support `allowUncheck` @chaishi ([#2241](https://github.com/Tencent/tdesign-vue-next/pull/2241))
- `Select`: `valueDisplay` callback adds `displayValue` parameter for setting `minCollapsedNum` scenario @uyarn ([#2243](https://github.com/Tencent/tdesign-vue-next/pull/2243))
- `Local`: Add Arabic language package @pengYYYYY ([#2240](https://github.com/Tencent/tdesign-vue-next/pull/2240))

### 🐞 Bug Fixes

- `Dialog`:
  - Remove current node immediately before component destruction, no need for `setTimeout` wait time @chaishi ([#2242](https://github.com/Tencent/tdesign-vue-next/pull/2242))
  - Fix type error @yaogengzhu ([#2247](https://github.com/Tencent/tdesign-vue-next/pull/2247))
- `Dropdown`: Fix abnormal calculation of third-level and above submenu overflow issues in some scenarios @uyarn ([#2252](https://github.com/Tencent/tdesign-vue-next/pull/2252))
- `TreeSelect`: Fix abnormal style when option text is in process @uyarn ([#2252](https://github.com/Tencent/tdesign-vue-next/pull/2252))
- `Tooltip`:
  - Modify trigger element delivery method @Aicmortal ([#2253](https://github.com/Tencent/tdesign-vue-next/pull/2253))
  - Fix issue where cannot auto-close after `duration` time ends @FliPPeDround ([#2255](https://github.com/Tencent/tdesign-vue-next/pull/2255))
- `Table`: Handle single click and double click event conflict issue, avoid triggering row selection or row expansion when double-clicking @chaishi ([#2256](https://github.com/Tencent/tdesign-vue-next/pull/2256))
- `Image`: Fix issue where image cannot display after dynamically modifying `src` value after first display error @sechi747 ([#2259](https://github.com/Tencent/tdesign-vue-next/pull/2259))
- `Swiper`: Loop playback navigation indicator display issue @wenkeming ([#2257](https://github.com/Tencent/tdesign-vue-next/pull/2257))
- `Volar`: Complete `volar` code prompt file @code2933 ([#2262](https://github.com/Tencent/tdesign-vue-next/pull/2262))
- `Select`: Fix not displaying value when `value` is not in `options` @Aicmortal ([#2267](https://github.com/Tencent/tdesign-vue-next/pull/2267))

### 🚧 Others

- `Radio`: Output complete test cases @chaishi ([#2241](https://github.com/Tencent/tdesign-vue-next/pull/2241))
- `docs`: Optimize last update date display @honkinglin ([#2261](https://github.com/Tencent/tdesign-vue-next/pull/2261))

## 🌈 1.0.2 `2023-01-05`

### 🚀 Features

- `AutoComplete`: @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
  - Add clear function `clearable`
  - Add auto-focus function `autofocus`
  - Add `enter/blur/compositionend/compositionstart` and other events, related parameters consistent with documentation
- `Input`: After updating API, component will be added with class name `t-is-default` by default @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))

### 🐞 Bug Fixes

- `DatePicker`:
  - Fix default value not displaying @Aicmortal ([#2229](https://github.com/Tencent/tdesign-vue-next/pull/2229))
  - Fix input box change panel not responding & month switching incorrect response @honkinglin ([#2238](https://github.com/Tencent/tdesign-vue-next/pull/2238))
- `Input`:
  - Fix `enter` event judgment, support code being `Enter` or `enter` @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
  - Handle issue where latest `value` cannot be obtained in `clear` event @chaishi ([#2231](https://github.com/Tencent/tdesign-vue-next/pull/2231))
- `AutoComplete`: Fix component error due to missing null check when `options` does not exist @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
- `Checkbox`: Fix `max` property invalid @FliPPeDround ([#2233](https://github.com/Tencent/tdesign-vue-next/pull/2233))

### 🚧 Others

- `AutoComplete`: Supplement complete test cases (35) @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
- `Link`: Supplement complete test cases (25) @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
- `Link`: Remove non-essential class name `t-size-m` @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
- `Button`: Remove non-essential class name `t-size-m` @chaishi ([#2219](https://github.com/Tencent/tdesign-vue-next/pull/2219))
- `Divider`: Output complete test cases @chaishi ([#2225](https://github.com/Tencent/tdesign-vue-next/pull/2225))

## 🌈 1.0.1 `2022-12-30`

### 🚀 Features

- `Table`: Support passing through pagination component `Pagination` slot `totalContent` @chaishi ([#2208](https://github.com/Tencent/tdesign-vue-next/pull/2208))

### 🐞 Bug Fixes

- `Avatar`: Fix duplicate ellipsis icon appearing when exceeding maximum configuration quantity @pengYYYYY ([#2203](https://github.com/Tencent/tdesign-vue-next/pull/2203))
- `DatePicker`: Fix year selector range display error @honkinglin ([#2204](https://github.com/Tencent/tdesign-vue-next/pull/2204))
- `Table`: Fix incorrect `newData` value in `onPageChange` parameter in local data pagination function @chaishi ([#2208](https://github.com/Tencent/tdesign-vue-next/pull/2208))
- `Space`: Fix warning caused by `size` parameter missing `Array` @pengYYYYY ([#2203](https://github.com/Tencent/tdesign-vue-next/pull/2203))

### 🚧 Others

- `Dialog`: Restore plugin type example code @pengYYYYY ([#2203](https://github.com/Tencent/tdesign-vue-next/pull/2203))
- `Link`: Fix suffix `icon` example code @pengYYYYY ([#2203](https://github.com/Tencent/tdesign-vue-next/pull/2203))

## 🌈 1.0.0 `2022-12-22`

### 🚀 Features

- `Table`: @chaishi ([#2183](https://github.com/Tencent/tdesign-vue-next/pull/2183))
  - Column configuration supports `stopPropagation: true` for setting a column's cells to prevent event bubbling
  - Virtual scrolling supports dynamic row height changes
- `Menu`: Style optimization @xiaosansiji ([#2172](https://github.com/Tencent/tdesign-vue-next/pull/2172))
- `TreeSelect`: `onVisibleChange` event adds callback parameter @uyarn ([#2184](https://github.com/Tencent/tdesign-vue-next/pull/2184))

### 🐞 Bug Fixes

- `Table`: @chaishi ([#2183](https://github.com/Tencent/tdesign-vue-next/pull/2183))
  - Fix table width too small shaking issue
  - Fixed header background color always remains gray, regardless of whether content overflows
- `Dropdown`: Fix issue where submenu cannot be selected and position is abnormal when multi-level menu length is too long @uyarn ([#2171](https://github.com/Tencent/tdesign-vue-next/pull/2171))
- `Slider`: Fix issue where `tooltip` property custom `content` does not work @ChrisLee0211 ([#2181](https://github.com/Tencent/tdesign-vue-next/pull/2181))
- `DatePicker`: Compatible with passing empty string @honkinglin ([#2169](https://github.com/Tencent/tdesign-vue-next/pull/2169))

## 🌈 0.x `2021-05-19 - 2022-12-14`

Visit [GitHub](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/tdesign-vue-next/CHANGELOG-0.x.md) to view `0.x` changelog
