import { AppToast } from '@/components/atoms';
import { ToastTypes } from '@/configs';
import { StyleSheet } from 'react-native';

export const InventoryPillHeader = () => {
  const items = ['Disposable Gloves', 'Drinking Water Bottles (19L)'];
  const text1 = String(items.length) + ' items are running low';
  const text2 = items.join(', ');
  return (
    <AppToast
      toastType={ToastTypes.WARNING}
      text1={text1}
      text2={text2}
      text1NumberOfLines={1}
      text2NumberOfLines={2}
      fullWidth
      text1Style={styles.text1Style}
    />
  );
};
const styles = StyleSheet.create({
  text1Style: {
    fontWeight: 'bold',
  },
});
