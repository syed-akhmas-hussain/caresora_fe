import { PatientLog } from '../mockData';
import { Fields } from '@/components/molecules/form';
import { useCallback, useMemo } from 'react';
import { VITAL_LABELS } from '../types';
import { InputOptions } from '@/components/molecules/inputs/choice';
import { LogCardFormValues } from '../../schema';

export const useLogCardEdit = (logData: PatientLog | undefined) => {
  const defaultValues: LogCardFormValues = useMemo(() => {
    const isEdit = !!logData;
    const vitals = logData?.vitals ?? [];

    const getDefaultVital = (key: VITAL_LABELS) => {
      if (!isEdit) return undefined;

      const value = vitals.find(v => v.label === key)?.value;
      return value ?? undefined;
    };

    return {
      vitals: isEdit ? [logData?.type?.toLowerCase()] : [],
      systolic: getDefaultVital(VITAL_LABELS.SYSTOLIC),
      diastolic: getDefaultVital(VITAL_LABELS.DIASTOLIC),
      temp: getDefaultVital(VITAL_LABELS.TEMP),
      spo2: getDefaultVital(VITAL_LABELS.SPO2),
      pulse: getDefaultVital(VITAL_LABELS.PULSE),
      note: logData?.description ?? '',
    };
  }, [logData]);

  const vitalfields: InputOptions[] = useMemo(
    () =>
      [
        {
          label: 'Vitals',
          value: 'vitals',
        },
        {
          label: 'Medication',
          value: 'medication',
        },
      ] as const,
    [],
  );

  const fields = useCallback(
    (values: LogCardFormValues) => {
      const baseFields = [
        {
          name: 'vitals',
          fieldType: 'RADIO',
          options: vitalfields,
        },
        {
          name: 'note',
          fieldType: 'MULTILINE',
          required: false,
          inBottomSheet: true,
        },
      ] as const satisfies Fields<LogCardFormValues>[];

      if (values.vitals?.includes('medication')) {
        return baseFields;
      }

      return [
        baseFields[0],
        { name: 'temp', fieldType: 'NUMBER' },
        {
          layout: 'row',
          fields: [
            { name: 'systolic', fieldType: 'NUMBER', inBottomSheet: true },
            { name: 'diastolic', fieldType: 'NUMBER', inBottomSheet: true },
          ],
        },
        {
          layout: 'row',
          fields: [
            { name: 'spo2', fieldType: 'NUMBER', inBottomSheet: true },
            { name: 'pulse', fieldType: 'NUMBER', inBottomSheet: true },
          ],
        },
        baseFields[1],
      ] satisfies Fields<LogCardFormValues>[];
    },
    [vitalfields],
  );

  return {
    defaultValues,
    fields,
  };
};
