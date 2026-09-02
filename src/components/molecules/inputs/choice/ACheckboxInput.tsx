import BouncyCheckbox, {
  BouncyCheckboxProps,
} from 'react-native-bouncy-checkbox';
import { FieldContainerRef, InputLabelAndErrors } from '../text';
import { Colors } from '@/theme';
import { StyleSheet, View } from 'react-native';
import { FeildWrapper } from '../components';
type ACheckboxInputProps = Omit<
  BouncyCheckboxProps,
  'onChange' | 'onValueChange'
> &
  InputLabelAndErrors & {
    value?: boolean;
    onChange?: (value: boolean) => void;
  } & FieldContainerRef;
export const ACheckboxInput = ({
  value,
  onChange,
  text = 'Check Box',
  label = 'Check Box',
  required = true,
  error,
  helperText,
  fieldContainerRef,
  ...rest
}: ACheckboxInputProps) => (
  <FeildWrapper
    ref={fieldContainerRef}
    required={required}
    label={label}
    error={error}
    helperText={helperText}
  >
    <View>
      <BouncyCheckbox
        {...rest}
        isChecked={value}
        onPress={onChange}
        fillColor={Colors.semantic.success}
        text={text}
        // iconStyle={styles.border}
        style={styles.border}
        textStyle={styles.textStyle}
        innerIconStyle={styles.border}
      />
    </View>
  </FeildWrapper>
);
const styles = StyleSheet.create({
  border: {
    borderColor: Colors.semantic.border,
  },
  textStyle: {
    textDecorationLine: 'none',
  },
});
