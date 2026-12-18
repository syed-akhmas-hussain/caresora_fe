import { useMemo } from 'react';
import { InventoryCardFormValues } from '../schema';
import { InputOptions } from '@/components/molecules/inputs/choice';
import { Fields } from '@/components/molecules/form';
import { InventoryItem } from '../components';

export const useInventoryCard = (currentLog: InventoryItem | null) => {
  const defaultValues: InventoryCardFormValues = useMemo(() => {
    const isEdit = !!currentLog;
    return {
      category: isEdit ? [currentLog?.category?.toLowerCase()] : [],
      name: isEdit ? currentLog?.name : '',
      minTreshold: isEdit ? currentLog?.minThreshold : undefined,
      qty: isEdit ? currentLog?.quantity : undefined,
      unit: isEdit ? currentLog?.unit : '',
    };
  }, [currentLog]);

  const inventoryOptions: InputOptions[] = useMemo(
    () =>
      [
        {
          label: 'Medical',
          value: 'medical',
        },
        {
          label: 'Kitchen',
          value: 'kitchen',
        },
        {
          label: 'Misc',
          value: 'misc',
        },
      ] as const,
    [],
  );

  const inventoryFields = useMemo(
    () =>
      [
        {
          name: 'category',
          fieldType: 'RADIO',
          options: inventoryOptions,
        },
        {
          name: 'name',
          fieldType: 'TEXT',
          inBottomSheet: true,
        },
        {
          layout: 'row',
          fields: [
            {
              name: 'minTreshold',
              fieldType: 'NUMBER',
              inBottomSheet: true,
            },
            {
              name: 'qty',
              fieldType: 'NUMBER',
              inBottomSheet: true,
            },
          ],
        },
        {
          name: 'unit',
          fieldType: 'TEXT',
          inBottomSheet: true,
        },
      ] as const satisfies Fields<InventoryCardFormValues>[],
    [inventoryOptions],
  );
  return {
    defaultValues,
    inventoryFields,
  };
};
