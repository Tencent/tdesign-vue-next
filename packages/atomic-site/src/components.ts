import { AccessibilityIcon, CodeIcon, PlayDemoIcon, TableIcon, TerminalRectangleIcon } from 'tdesign-icons-vue-next';

export const tabs = [
  { id: 'demo', title: 'Demo', icon: PlayDemoIcon },
  { id: 'api', title: 'API', icon: TableIcon },
  { id: 'code', title: 'Code', icon: CodeIcon },
  { id: 'cli', title: 'CLI', icon: TerminalRectangleIcon },
  { id: 'a11y', title: 'A11y', icon: AccessibilityIcon },
];

type Prop = [name: string, defaultValue: string, type: string, description: string];
type Pair = [title: string, description: string];
export interface ComponentDoc {
  id: string;
  title: string;
  label: string;
  summary: string;
  demos: Pair[];
  props: Prop[];
  a11y: Pair[];
}
const size: Prop = ['size', 'medium', 'small | medium | large', '设置组件尺寸。'];
const theme: Prop = ['theme', 'default', 'default | primary | danger | warning | success', '设置语义颜色。'];
const disabled: Prop = ['disabled', 'false', 'boolean', '是否禁用。'];
const primitive: Prop = ['asChild', 'false', 'boolean', '将属性和行为传递给唯一的子元素。'];

export const components: ComponentDoc[] = [
  {
    id: 'button',
    title: 'Button',
    label: '按钮',
    summary: '按钮用于触发操作，例如提交表单、删除记录或购买商品。',
    demos: [
      ['基础按钮', '基础按钮包括填充按钮、描边按钮、虚框按钮和文字按钮。'],
      ['图标按钮', '使用图标补充操作含义，可以通过 icon 属性或插槽传入图标。'],
      ['幽灵按钮', '设置 ghost 让背景透明。请在有色背景上检查文字和边框的对比度。'],
      ['Block 按钮', '设置 block 让按钮占满所在容器的宽度。'],
      ['不同颜色主题按钮', '通过 theme 区分常规、主要、危险、警告和成功操作。'],
      ['禁用状态', '操作条件不满足时，使用 disabled 禁止点击。'],
      ['纯图标按钮', '省略按钮文字，用图标表达操作。实际应用中请提供 aria-label。'],
      ['不同形状的按钮', '通过 shape 在矩形、正方形、圆角和圆形之间切换。'],
      ['加载样式', '异步任务进行时使用 loading 提示进度，并防止重复提交。'],
      ['语义元素按钮', '使用 as 指定渲染元素。提供 href 时，默认渲染为链接。'],
    ],
    props: [
      ['as', 'button', 'string | Component', '指定渲染元素。仅设置 href 时自动使用 a。'],
      primitive,
      ['block', 'false', 'boolean', '是否占满容器宽度。'],
      disabled,
      ['icon', '—', 'VNode', '按钮前置图标，也可通过同名插槽传入。'],
      ['loading', 'false', 'boolean', '显示加载指示器并禁用操作。'],
      size,
      ['theme', '按 variant 决定', theme[2], '填充按钮默认使用 primary，其他形式使用 default。'],
      ['variant', 'base', 'base | outline | dashed | text', '按钮的视觉形式。'],
      ['shape', 'rectangle', 'rectangle | square | round | circle', '按钮的外形。'],
      ['ghost', 'false', 'boolean', '使用透明背景。'],
      ['type', 'button', 'button | submit | reset', '原生按钮类型。'],
      ['href', '—', 'string', '链接目标。'],
      ['form', '—', 'string', '关联表单的 id。'],
      ['content', '—', 'string | VNode', '没有默认插槽时显示的内容。'],
      ['suffix', '—', 'VNode', '右侧图标。'],
      ['tag', '—', 'button | a | div', '指定标签，优先级低于 as。'],
    ],
    a11y: [
      ['Tab', '在可用的按钮之间移动焦点。禁用的原生按钮会跳过。'],
      ['Enter', '激活原生按钮或带 href 的链接。'],
      ['Space', '释放空格键时激活原生按钮。'],
      ['aria-label', '为纯图标按钮提供操作名称，例如“下载文件”。'],
    ],
  },
  {
    id: 'link',
    title: 'Link',
    label: '链接',
    summary: '链接用于在页面之间跳转，也可以指向文件或当前页面中的某个位置。',
    demos: [
      ['基础链接', '选择适合内容的主题颜色。'],
      ['下划线', '用下划线标明正文中的可点击文字。'],
      ['带图标的链接', '在链接两侧添加图标，提示跳转方向或链接类型。'],
      ['悬停效果', '使用 hover 设置悬停时的下划线或颜色变化。'],
      ['禁用状态', '禁用的链接不会触发跳转。'],
      ['不同尺寸的链接', '根据周围文字的字号选择链接尺寸。'],
    ],
    props: [
      ['href', '—', 'string', '跳转地址。'],
      ['target', '—', 'string', '打开目标页面的方式。'],
      ['rel', '—', 'string', '当前页与目标页的关系。'],
      ['download', '—', 'string | boolean', '下载目标资源。'],
      theme,
      size,
      disabled,
      ['hover', 'underline', 'color | underline', '悬停效果。'],
      ['underline', 'false', 'boolean', '常显下划线。'],
      ['as', 'a', 'string | Component', '渲染元素。'],
      primitive,
    ],
    a11y: [
      ['Tab', '带 href 的可用链接可以通过 Tab 聚焦。'],
      ['Enter', '打开当前链接。'],
      ['链接文字', '说明目的地。若在新窗口打开，请提前提示。'],
    ],
  },
  {
    id: 'divider',
    title: 'Divider',
    label: '分割线',
    summary: '分割线用于区分不同内容区域，或分隔一组并列操作。',
    demos: [
      ['水平分割线', '默认水平显示。使用 dashed 切换为虚线。'],
      ['垂直分割线', '在同一行的内容之间设置垂直分隔。'],
      ['带文字的分割线', '在分割线中插入文字，并使用 align 调整文字位置。'],
    ],
    props: [
      ['layout', 'horizontal', 'horizontal | vertical', '分割方向。'],
      ['align', 'center', 'left | center | right', '水平分割线的文字位置。'],
      ['dashed', 'false', 'boolean', '水平分割线是否为虚线。'],
      primitive,
    ],
    a11y: [
      ['role', '用于区分结构时设置 role="separator"。纯装饰分隔可使用 aria-hidden="true"。'],
      ['aria-orientation', '垂直分隔时将方向设置为 vertical。'],
    ],
  },
  {
    id: 'avatar',
    title: 'Avatar',
    label: '头像',
    summary: '头像用于标识用户或团队，可以展示图片、文字或图标。',
    demos: [
      ['基础头像', '可以使用图标、图片或文字作为头像内容。'],
      ['头像形状', '选择圆形或圆角方形头像。'],
      ['头像尺寸', '支持预设尺寸和自定义 CSS 长度。'],
      ['文字头像', '根据可用宽度缩放文字。'],
      ['头像组', '在 AvatarGroup 中组合多个头像。'],
      ['堆叠方向', '通过 cascading 调整相邻头像的覆盖顺序。'],
      ['显示数量', '使用 max 限制可见头像数量。'],
    ],
    props: [
      ['image', '—', 'string', '图片地址。'],
      ['alt', '—', 'string', '图片替代文本。'],
      ['size', 'medium', 'small | medium | large | string', '预设尺寸或自定义长度。'],
      ['shape', 'circle', 'circle | round', '头像形状。'],
      ['hideOnLoadFailed', 'false', 'boolean', '加载失败时隐藏图片。'],
      ['content', '—', 'string | VNode', '文字或自定义内容。'],
      ['icon', '—', 'VNode', '头像图标。'],
    ],
    a11y: [
      ['alt', '当头像单独标识用户时提供用户名。旁边已有姓名时可使用空替代文本。'],
      ['交互', '需要点击头像打开资料时，将其放在带有明确名称的链接或按钮中。'],
    ],
  },
  {
    id: 'badge',
    title: 'Badge',
    label: '徽标',
    summary: '徽标附着在其他元素上，用于显示数量或提示状态变化。',
    demos: [
      ['小红点', '无需精确数字时用圆点提示更新。'],
      ['数字徽标', '指定计数、零值显示策略和最大显示值。'],
      ['自定义内容', '显示短文本或自定义内容。'],
      ['徽标尺寸', '根据被标记的元素选择尺寸。'],
      ['徽标形状', '使用 shape 设置边角形状。'],
      ['位置偏移', '使用 offset 微调徽标与内容的距离。'],
    ],
    props: [
      ['count', '0', 'number | string | VNode', '显示的内容。'],
      ['maxCount', '99', 'number', '超过此值时显示上限和加号。'],
      ['dot', 'false', 'boolean', '显示圆点。'],
      ['showZero', 'false', 'boolean', '计数为零时仍显示。'],
      ['shape', 'circle', 'circle | round', '徽标形状。'],
      ['size', 'medium', 'small | medium', '徽标大小。'],
      ['offset', '—', '[string | number, string | number]', '位置偏移。'],
    ],
    a11y: [
      ['状态说明', '为圆点补充可读的状态，例如“有未读消息”。'],
      ['动态数量', '需要朗读更新时，可给承载消息数量的区域添加 aria-live="polite"。'],
    ],
  },
  {
    id: 'tag',
    title: 'Tag',
    label: '标签',
    summary: '标签用于标注内容的分类、属性或状态，也可组成可选的筛选项。',
    demos: [
      ['基础标签', '组合主题和样式区分标签的含义。'],
      ['带图标的标签', '通过图标强化分类信息。'],
      ['可关闭标签', '开启 closable 并监听 close 事件处理移除操作。'],
      ['可选标签', '使用 TagCheck 切换选中状态。'],
      ['标签组', '通过 TagCheckGroup 管理单选和多选。'],
      ['文字省略', '设置 maxWidth 限制标签宽度。'],
      ['标签尺寸', '使用 size 选择标签大小。'],
      ['标签形状', '支持方形、圆角和标记样式。'],
      ['自定义颜色', '通过 color 指定主题色。'],
    ],
    props: [
      theme,
      ['variant', 'dark', 'dark | light | outline | light-outline', '标签样式。'],
      size,
      ['shape', 'square', 'square | round | mark', '标签形状。'],
      ['color', '—', 'string', '自定义颜色。'],
      ['closable', 'false', 'boolean', '显示关闭操作。'],
      disabled,
      ['maxWidth', '—', 'string | number', '最大宽度。'],
      ['title', '—', 'string | boolean', '悬停提示。'],
    ],
    a11y: [
      ['标签文字', '用文字描述分类或状态，避免仅用颜色区分。'],
      ['关闭操作', '为可移除标签提供键盘操作和明确的名称，移除后将焦点移至相邻标签。'],
    ],
  },
  {
    id: 'spinner',
    title: 'Spinner',
    label: '加载指示器',
    summary: '加载指示器用于提示用户正在等待的操作仍在进行。',
    demos: [['基础用法', '通过字号调整指示器大小，使用 label 描述当前任务。']],
    props: [['label', 'Loading', 'string', '提供给辅助技术的加载状态描述。']],
    a11y: [
      ['role', '组件使用 status 角色标记加载状态。'],
      ['label', '为不同任务设置明确的描述，例如“正在上传附件”。'],
    ],
  },
];

export const buttonVariants = [
  ['填充按钮', '用于当前页面最重要的操作，例如确认提交或创建项目。'],
  ['描边按钮', '用于次要操作，常与填充按钮搭配，帮助用户区分操作优先级。'],
  ['虚框按钮', '使用虚线边框，适合在表单中添加新的配置项。'],
  ['文字按钮', '适合表格操作栏、标题栏等空间有限的区域。'],
];
