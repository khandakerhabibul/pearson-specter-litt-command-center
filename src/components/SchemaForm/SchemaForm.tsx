'use client';

import React from 'react';
import { FormHeader } from './FormHeader';
import { FormSection } from './FormSection';
import { FormActions } from './FormActions';
import { TaskSchema, FormData } from '@/common/types';
import { useSchemaForm } from '@/hooks/useSchemaForm';

interface SchemaFormProps {
  schema: TaskSchema;
  initialData: FormData;
  taskId: string;
  onClose: () => void;
}

/**
 * NOTE - SchemaForm is the main entry point for rendering dynamic tasks.
 * It manages form state, visibility logic and modular UI components.
 */
export function SchemaForm({
  schema,
  initialData,
  taskId,
  onClose,
}: SchemaFormProps) {
  const {
    control,
    handleSubmit,
    isValid,
    isFieldVisible,
    isSectionVisible,
    roleRules,
    onSubmit,
  } = useSchemaForm({ schema, initialData, taskId, onClose });

  return (
    <div className='space-y-8 animate-in fade-in duration-500'>
      <FormHeader title={schema.title} description={schema.description} />

      <div className='space-y-8 pb-20'>
        {schema.sections.map((section) => {
          if (!isSectionVisible(section.key)) return null;
          return (
            <FormSection
              key={section.key}
              section={section}
              control={control}
              isFieldVisible={isFieldVisible}
            />
          );
        })}
      </div>

      <FormActions
        actions={schema.actions}
        isValid={isValid}
        disabledActions={roleRules?.disabledActions}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
      />
    </div>
  );
}
