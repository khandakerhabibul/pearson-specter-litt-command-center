import { useCallback, useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { TaskSchema, Field, FormData } from '@/common/types';
import { useUser } from '@/context/UserProvider';
import { toast } from 'sonner';

interface UseSchemaFormProps {
  schema: TaskSchema;
  initialData: FormData;
  taskId: string;
  onClose: () => void;
}

export function useSchemaForm({
  schema,
  initialData,
  taskId,
  onClose,
}: UseSchemaFormProps) {
  const { user } = useUser();
  const form = useForm({ defaultValues: initialData || {} });
  const { control, handleSubmit } = form;
  const formValues = useWatch({ control }) as FormData;

  const roleRules = useMemo(() => {
    return user?.role && schema.roleVisibility
      ? schema.roleVisibility[user.role]
      : { hiddenFields: [], hiddenSections: [], disabledActions: [] };
  }, [user, schema.roleVisibility]);

  const isFieldVisible = useCallback(
    (field: Field) => {
      // NOTE - Role-based visibility check
      if (roleRules?.hiddenFields?.includes(field.key)) return false;

      // NOTE - Conditional visibility check based on other field values
      if (field.visibleWhen) {
        const targetValue = formValues[field.visibleWhen.field];
        if (
          targetValue === undefined ||
          targetValue === null ||
          targetValue === ''
        ) {
          return false;
        }

        if (field.visibleWhen.equals !== undefined) {
          return targetValue === field.visibleWhen.equals;
        }
        if (field.visibleWhen.notEquals !== undefined) {
          return targetValue !== field.visibleWhen.notEquals;
        }
      }
      return true;
    },
    [roleRules, formValues],
  );

  const isSectionVisible = useCallback(
    (sectionKey: string) => {
      // NOTE - Check if the entire section is hidden for the current role
      return !roleRules?.hiddenSections?.includes(sectionKey);
    },
    [roleRules],
  );

  const isValid = useMemo(() => {
    // NOTE - Centralized validation logic that respects visibility rules
    let valid = true;
    for (const section of schema.sections) {
      if (!isSectionVisible(section.key)) continue;

      for (const field of section.fields) {
        if (!isFieldVisible(field)) continue;

        if (field.required) {
          const val = formValues[field.key];
          if (field.type === 'checkbox') {
            if (val !== true) valid = false;
          } else {
            if (val === undefined || val === null || val === '') valid = false;
          }
        }
      }
    }
    return valid;
  }, [formValues, schema, isFieldVisible, isSectionVisible]);

  const onSubmit = useCallback(
    async (data: FormData, actionKey: string) => {
      // NOTE - Prepare data for submission by filtering out hidden fields
      const cleanedData = { ...data };
      schema.sections.forEach((sec) => {
        sec.fields.forEach((f) => {
          if (!isFieldVisible(f) || !isSectionVisible(sec.key)) {
            delete cleanedData[f.key];
          }
        });
      });

      const payload = {
        taskId,
        action: actionKey,
        formData: cleanedData,
        submittedAt: new Date().toISOString(),
        submittedBy: user?.id || 'unknown',
      };

      console.log(
        'NOTE - Submitting Payload:',
        JSON.stringify(payload, null, 2),
      );

      toast.success('Task action submitted successfully', {
        description: `Action: ${actionKey} completed. Check console for payload.`,
      });

      // NOTE - Optimistic update or close the form upon success
      onClose();
    },
    [taskId, user?.id, schema, isFieldVisible, isSectionVisible, onClose],
  );

  return {
    control,
    handleSubmit,
    isValid,
    isFieldVisible,
    isSectionVisible,
    roleRules,
    onSubmit,
  };
}
