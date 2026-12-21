import _InputOTP from './input-otp';
import { withInstall } from '@tdesign/shared-utils';
import { TdInputOTPProps } from './type';

import './style';

export * from './type';

export type InputOTPProps = TdInputOTPProps;

export const InputOTP = withInstall(_InputOTP, 'TInputOtp');

export default InputOTP;
