import { Upload } from 'lucide-react-native';
import { moderateScale, Sizes } from '@/theme';
import { onUploadPress } from '@/utils';
import { AFileInputProps } from './types';
import { AppImage, AppPressable } from '@/components/atoms';
import { FeildWrapper } from '../components';

export const AFileInput = ({
  value,
  onChange,
  label = 'File Input',
  error,
  helperText,
  required,
  fieldContainerRef,
}: AFileInputProps) => {
  const onPress = () => onUploadPress(onChange);
  return (
    <FeildWrapper
      ref={fieldContainerRef}
      required={required}
      label={label}
      error={error}
      helperText={helperText}
    >
      <AppPressable onPress={onPress}>
        <AppImage
          source={value}
          fallbackComponent={<Upload size={moderateScale(Sizes._5xl)} />}
        />
      </AppPressable>
    </FeildWrapper>
  );
};
