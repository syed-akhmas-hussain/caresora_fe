import {
  LegendList,
  LegendListProps,
  LegendListRef,
} from '@legendapp/list/react-native';
import { forwardRef } from 'react';

export type VirtualizedListProps<T> = LegendListProps<T>;

const VirtualizedListInner = <T,>(
  props: VirtualizedListProps<T>,
  ref: React.ForwardedRef<LegendListRef>,
) => {
  return <LegendList {...props} ref={ref} recycleItems />;
};

export const VirtualizedList = forwardRef(VirtualizedListInner) as <T>(
  props: VirtualizedListProps<T> & {
    ref?: React.Ref<LegendListRef>;
  },
) => React.ReactElement;
