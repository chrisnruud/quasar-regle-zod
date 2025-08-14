import { type Dto, Schema } from 'src/schema';
import { useRegleSchema } from '@regle/schemas';
import type { RegleFieldStatus } from '@regle/core';

export const useCustomerValidation = (customer: Dto) => {
  const { r$ } = useRegleSchema(customer, Schema, {
    syncState: { onValidate: true, onUpdate: true },
  });
  const quasarConfig = (fieldState: { $error: boolean; $errors: string[] } | undefined) => ({
    error: fieldState?.$error || false,
    'error-message': fieldState?.$errors?.[0] || '',
  });

  return {
    r$,
    getContactPersonNameConfig: (index: number) =>
      quasarConfig(r$.contactPersons?.$each?.[index]?.name),
    getContactPersonEmailConfig: (index: number) =>
      quasarConfig(r$.contactPersons?.$each?.[index]?.email),
    getContactPersonPhoneConfig: (index: number) =>
      quasarConfig(r$.contactPersons?.$each?.[index]?.phone),
    validateField: (fieldPath: string) => {
      const pathSegments = fieldPath.split('.');

      const fieldStatus = pathSegments.reduce((obj: unknown, key: string) => {
        if (obj && typeof obj === 'object') {
          if (/^\d+$/.test(key)) {
            const arrayObj = obj as Record<string, unknown>;
            if ('$each' in arrayObj) {
              const eachObj = arrayObj.$each as Record<string, unknown>;
              return eachObj[key];
            }
          }

          if (key in obj) {
            return (obj as Record<string, unknown>)[key];
          }
        }
        return undefined;
      }, r$) as RegleFieldStatus | undefined;
      fieldStatus?.$touch();
    },
  };
};
