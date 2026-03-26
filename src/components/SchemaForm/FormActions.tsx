'use client';

import React from 'react';
import { UseFormHandleSubmit } from 'react-hook-form';
import { TaskSchema, ButtonVariants, FormData } from '@/common/types';
import { Button } from '@/components/ui/Button';

interface FormActionsProps {
  actions: TaskSchema['actions'];
  isValid: boolean;
  disabledActions?: string[];
  handleSubmit: UseFormHandleSubmit<FormData>;
  onSubmit: (data: FormData, actionKey: string) => void;
}

export function FormActions({
  actions,
  isValid,
  disabledActions,
  handleSubmit,
  onSubmit,
}: FormActionsProps) {
  const variantMap: Record<string, ButtonVariants> = {
    primary: 'default',
    secondary: 'secondary',
    outline: 'outline',
    destructive: 'destructive',
  };

  return (
    <div className='fixed bottom-0 right-0 left-0 lg:left-0 md:left-[50%] bg-background border-t p-4 flex gap-3 justify-end shadow-[0_-4px_24px_-8px_rgba(0,0,0,0.1)]'>
      {actions.map((action) => {
        if (disabledActions?.includes(action.key)) return null;

        const disabled = action.requiresAllRequired ? !isValid : false;

        return (
          <Button
            key={action.key}
            variant={variantMap[action.variant] ?? 'default'}
            disabled={disabled}
            onClick={handleSubmit((data: FormData) =>
              onSubmit(data, action.key),
            )}
          >
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}
