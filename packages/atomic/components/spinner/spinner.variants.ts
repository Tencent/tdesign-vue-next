export const spinnerInnerStyle = {
  background: 'conic-gradient(from 90deg, transparent 0deg, currentColor 360deg)',
  WebkitMask: 'radial-gradient(farthest-side, transparent 65%, black 65%)',
  mask: 'radial-gradient(farthest-side, transparent 65%, black 65%)',
};

export const spinnerClassMap = {
  root: 'layer-td:inline-block layer-td:animate-spin layer-td:size-[1em] layer-td:text-brand',
  inner: 'layer-td:block layer-td:size-full layer-td:rounded-full',
};
