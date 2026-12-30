/**
 * Thumbnail strip geometry (aligned with legacy):
 * 16:9-ish thumbs, 40px height → width 72px (w-18), 4px gap.
 * Shared by variants (class strings) and body (scroll translate style).
 */
export const thumbGeometry = {
  height: 40,
  width: 72,
  gap: 4,
  /** Visible thumbnails in the strip (aligned with legacy). */
  visible: 7,
  /** Thumbnails on one side of the active one, used to center it. */
  center: 3,
} as const;

/** Strip width = 7 thumbs + 6 gaps. */
export const thumbStripWidth =
  thumbGeometry.width * thumbGeometry.visible + thumbGeometry.gap * (thumbGeometry.visible - 1);

/** Left offset to center the active thumb = 3 thumbs + 3 gaps. */
export const thumbCenterOffset = thumbGeometry.width * thumbGeometry.center + thumbGeometry.gap * thumbGeometry.center;

export const imageViewerClassMap = {
  overlay: 'layer-td:fixed layer-td:inset-0 layer-td:z-[2500] layer-td:bg-black/60',

  content: [
    'layer-td:fixed layer-td:inset-0 layer-td:z-[2500] layer-td:flex layer-td:flex-col layer-td:items-center layer-td:justify-center layer-td:outline-none',
    'layer-td:data-[state=open]:animate-in layer-td:data-[state=open]:fade-in',
    'layer-td:data-[state=closed]:animate-out layer-td:data-[state=closed]:fade-out',
  ].join(' '),

  contentModelessRoot: 'group layer-td1:pointer-events-none',

  contentModeless: [
    'layer-td1:pointer-events-auto layer-td1:relative',
    'layer-td1:overflow-hidden layer-td1:rounded-lg layer-td1:border layer-td1:border-component-stroke layer-td1:bg-container layer-td1:shadow-lg',
    'layer-td1:[&_[data-slot=image-viewer-body]]:py-4',
    'layer-td1:[&_[data-slot=image-viewer-body]_img]:max-w-[min(80vw,800px)]',
    'layer-td1:[&_[data-slot=image-viewer-body]_img]:max-h-[min(80vh,600px)]',
  ].join(' '),

  contentModelessMotion: [
    'layer-td:flex layer-td:size-full layer-td:flex-col layer-td:overflow-hidden',
    'layer-td:group-data-[state=open]:animate-in layer-td:group-data-[state=open]:fade-in layer-td:group-data-[state=open]:zoom-in layer-td:group-data-[state=open]:duration-300',
    'layer-td:group-data-[state=closed]:animate-out layer-td:group-data-[state=closed]:fade-out layer-td:group-data-[state=closed]:zoom-out layer-td:group-data-[state=closed]:duration-300',
  ].join(' '),

  dragHandle:
    'layer-td:relative layer-td:z-20 layer-td:flex layer-td:h-10 layer-td:w-full layer-td:shrink-0 layer-td:cursor-move layer-td:select-none layer-td:items-center layer-td:justify-center layer-td:bg-container-secondary layer-td:text-td-sm layer-td:font-semibold layer-td:leading-6 layer-td:text-text-primary',
  dragHandleStatic: 'layer-td:cursor-auto',

  body: 'layer-td:flex layer-td:min-h-0 layer-td:flex-1 layer-td:items-center layer-td:justify-center',

  modalBox: 'layer-td:will-change-transform',

  modalImage: [
    'layer-td:block layer-td:object-contain layer-td:will-change-transform',
    'layer-td:max-w-[min(90vw,1000px)] layer-td:max-h-[min(90vh,800px)]',
    'layer-td:transition-transform layer-td:duration-200 layer-td:ease-out',
  ].join(' '),

  footer: 'layer-td:absolute layer-td:bottom-8 layer-td:left-1/2 layer-td:z-10 layer-td:-translate-x-1/2',
  footerModeless: [
    'layer-td1:static layer-td1:h-[66px] layer-td1:shrink-0 layer-td1:translate-x-0',
    'layer-td1:[&>div]:h-full',
    'layer-td1:[&>div]:justify-center',
    'layer-td1:[&>div]:rounded-none',
    'layer-td1:[&>div]:bg-transparent',
    'layer-td1:[&>div]:px-0',
  ].join(' '),

  footerContent: [
    'layer-td:flex layer-td:items-center layer-td:gap-1',
    'layer-td:rounded-md layer-td:bg-container layer-td:px-2 layer-td:py-0 layer-td:h-[50px]',
  ].join(' '),
  footerButton: [
    'layer-td:flex layer-td:size-8 layer-td:items-center layer-td:justify-center layer-td:rounded layer-td:text-text-primary layer-td:transition-colors layer-td:cursor-pointer',
    'layer-td:hover:bg-container-hover',
  ].join(' '),

  footerScaleText:
    'layer-td:min-w-10 layer-td:text-center layer-td:text-sm layer-td:tabular-nums layer-td:text-text-primary',

  closeBtn: [
    'layer-td:absolute layer-td:right-10 layer-td:top-25 layer-td:z-10',
    'layer-td:flex layer-td:items-center layer-td:justify-center',
    'layer-td:size-10 layer-td:rounded-full layer-td:bg-black/40 layer-td:text-white layer-td:backdrop-blur layer-td:transition-colors layer-td:hover:bg-black/20 layer-td:hover:text-white layer-td:cursor-pointer',
    'layer-td:[&>svg]:text-[24px]',
  ].join(' '),
  closeBtnModeless: [
    'layer-td1:right-4 layer-td1:top-2 layer-td1:size-6 layer-td1:rounded-none layer-td1:bg-transparent layer-td1:text-text-secondary layer-td1:backdrop-blur-none',
    'layer-td1:hover:bg-container-secondary-hover layer-td1:hover:text-text-primary',
    'layer-td1:[&>svg]:text-[16px]',
  ].join(' '),

  navArrow: [
    'layer-td:absolute layer-td:top-1/2 layer-td:z-10 layer-td:flex layer-td:size-10 layer-td:-translate-y-1/2',
    'layer-td:flex layer-td:items-center layer-td:justify-center',
    'layer-td:rounded-full layer-td:bg-black/40 layer-td:text-[24px] layer-td:text-white layer-td:backdrop-blur layer-td:transition-colors layer-td:hover:bg-black/20 layer-td:hover:text-white layer-td:cursor-pointer',
  ].join(' '),

  navArrowPrev: 'layer-td:left-10',
  navArrowNext: 'layer-td:right-10',

  header: [
    'layer-td:absolute layer-td:inset-x-0 layer-td:top-0 layer-td:z-10',
    'layer-td:flex layer-td:items-center layer-td:justify-center layer-td:bg-container',
    'layer-td:overflow-visible layer-td:transition-[height,padding] layer-td:duration-200',
    'layer-td:h-16',
  ].join(' '),

  headerCollapsed: 'layer-td:h-3',

  headerCollapseBtn: [
    'layer-td:absolute layer-td:bottom-0 layer-td:left-1/2 layer-td:z-10 layer-td:-translate-x-1/2 layer-td:translate-y-1/2',
    'layer-td:flex layer-td:size-5 layer-td:items-center layer-td:justify-center layer-td:rounded-full layer-td:bg-container layer-td:text-text-primary',
    'layer-td:[&>svg]:transition-transform layer-td:[&>svg]:duration-200',
    'layer-td:[&[data-expanded=true]>svg]:rotate-180',
  ].join(' '),

  headerPrev: 'layer-td:relative layer-td:flex layer-td:overflow-hidden',

  headerTrans:
    'layer-td:flex layer-td:h-full layer-td:items-center layer-td:gap-1 layer-td:transition-transform layer-td:duration-200',

  headerTitle: [
    'layer-td:absolute layer-td:top-23 layer-td:left-1/2 layer-td:z-10 layer-td:-translate-x-1/2',
    'layer-td:rounded layer-td:bg-black/40 layer-td:px-2 layer-td:py-0.5 layer-td:text-sm layer-td:text-white layer-td:tabular-nums',
  ].join(' '),

  headerBox: [
    'layer-td:flex layer-td:h-10 layer-td:w-18 layer-td:shrink-0 layer-td:cursor-pointer layer-td:items-center layer-td:justify-center layer-td:overflow-hidden layer-td:rounded layer-td:border layer-td:border-solid layer-td:border-transparent layer-td:bg-container-secondary layer-td:transition-colors',
    'layer-td:hover:border-brand',
    'layer-td:data-[active=true]:border-brand',
  ].join(' '),

  headerBoxImg: 'layer-td:h-full layer-td:w-auto layer-td:object-contain',

  headerBoxError: 'layer-td:text-text-placeholder',

  imgError:
    'layer-td:flex layer-td:size-110 layer-td:items-center layer-td:justify-center layer-td:rounded-sm layer-td:bg-component-disabled layer-td:text-td-sm layer-td:text-black',

  imgErrorContent:
    'layer-td:flex layer-td:size-full layer-td:flex-col layer-td:flex-wrap layer-td:items-center layer-td:justify-center',

  imgErrorIcon: 'layer-td:text-[4em]',

  imgErrorText: 'layer-td:mt-2',

  trigger:
    'layer-td:relative layer-td:inline-flex layer-td:cursor-pointer layer-td:overflow-hidden layer-td:rounded layer-td:size-full',

  triggerImg: 'layer-td:size-full layer-td:object-contain',

  triggerMask: [
    'layer-td:absolute layer-td:inset-0 layer-td:flex layer-td:items-center layer-td:justify-center layer-td:gap-1 layer-td:bg-black/60 layer-td:text-white layer-td:text-td-sm layer-td:opacity-0 layer-td:transition-opacity layer-td:hover:opacity-100',
  ].join(' '),
};
