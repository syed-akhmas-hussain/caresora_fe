import { ADateInput, ADateTimeInput, ATimeInput } from '../inputs/date_time';
import { AFileInput, AOtpInput } from '../inputs/special';
import { AppAvatarUploader } from '../inputs/special/AppAvatarUploader';
import {
  AEmailInput,
  AMultilineInput,
  ANumberInput,
  APasswordInput,
  APhoneInput,
  ATextInput,
} from '../inputs/text';

export const FORM = {
  AVATAR: AppAvatarUploader,
  DATE: ADateInput,
  DATE_TIME: ADateTimeInput,
  EMAIL: AEmailInput,
  FILE: AFileInput,
  MULTILINE: AMultilineInput,
  NUMBER: ANumberInput,
  OTP: AOtpInput,
  PASSWORD: APasswordInput,
  PHONE: APhoneInput,
  TEXT: ATextInput,
  TIME: ATimeInput,
} as const;
