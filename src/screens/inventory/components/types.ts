import { InventoryItem } from './inventoryMockData';

export type InventoryCardProps = {
  item: InventoryItem;
  onPress: (item: InventoryItem) => void;
};
