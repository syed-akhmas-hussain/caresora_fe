import { AppPressableProps } from '@/components/atoms';

export type InventoryCardProps = {
  category: 'Medical' | 'Kitchen' | 'Misc';
  onPress?: AppPressableProps['onPress'];
} & Record<'name' | 'unit', string> &
  Record<'minThreshold' | 'quantity', number>;
