export type InventoryCardProps = {
  category: 'Medical' | 'Kitchen' | 'Misc';
} & Record<'name' | 'unit', string> &
  Record<'minThreshold' | 'quantity', number>;
