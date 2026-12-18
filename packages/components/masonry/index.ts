import _Masonry from './masonry';
import { withInstall } from '@tdesign/shared-utils';
import { TdMasonryProps } from './type';

import './style';

export * from './type';
export type MasonryProps = TdMasonryProps;

export const Masonry = withInstall(_Masonry);
export default Masonry;
