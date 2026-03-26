'use client';

import React from 'react';
import { Control } from 'react-hook-form';
import { Field, Section, FormData } from '@/common/types';
import { DynamicFormField } from '../DynamicFormField';

interface FormSectionProps {
  section: Section;
  control: Control<FormData>;
  isFieldVisible: (field: Field) => boolean;
}

export function FormSection({
  section,
  control,
  isFieldVisible,
}: FormSectionProps) {
  return (
    <div className='space-y-4'>
      <h4 className='font-semibold text-lg text-foreground border-b pb-2'>
        {section.heading}
      </h4>
      <div className='grid gap-6'>
        {section.fields.map((field) => {
          if (!isFieldVisible(field)) return null;

          return (
            <div key={field.key} className='space-y-2'>
              {field.type !== 'checkbox' && (
                <label className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-1'>
                  {field.label}
                  {field.required && (
                    <span className='text-destructive'>*</span>
                  )}
                </label>
              )}
              <DynamicFormField field={field} control={control} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
