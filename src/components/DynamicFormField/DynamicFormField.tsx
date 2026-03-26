'use client';

import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { Field, FormData, TableRowData } from '@/common/types';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { TableField } from '../TableField';

interface DynamicFormFieldProps {
  field: Field;
  control: Control<FormData>;
}

export function DynamicFormField({ field, control }: DynamicFormFieldProps) {
  return (
    <Controller
      name={field.key}
      control={control}
      render={({ field: rfField }) => {
        if (
          field.type === 'text' ||
          field.type === 'number' ||
          field.type === 'date'
        ) {
          return (
            <Input
              id={field.key}
              type={field.type}
              placeholder={field.placeholder}
              {...rfField}
              value={(rfField.value as string | number) ?? ''}
              disabled={field.readonly}
            />
          );
        }
        if (field.type === 'currency') {
          return (
            <div className='relative'>
              <span className='absolute left-3 top-2.5 text-muted-foreground text-sm'>
                $
              </span>
              <Input
                id={field.key}
                type='number'
                className='pl-7'
                placeholder={field.placeholder}
                {...rfField}
                value={(rfField.value as string | number) ?? ''}
                disabled={field.readonly}
              />
            </div>
          );
        }
        if (field.type === 'textarea') {
          return (
            <Textarea
              id={field.key}
              placeholder={field.placeholder}
              {...rfField}
              value={(rfField.value as string) ?? ''}
              disabled={field.readonly}
            />
          );
        }
        if (field.type === 'checkbox') {
          return (
            <div className='flex items-center space-x-2 pt-2'>
              <Checkbox
                id={field.key}
                checked={rfField.value === true}
                onCheckedChange={rfField.onChange}
                disabled={field.readonly}
              />
              <label
                htmlFor={field.key}
                className='text-sm font-medium leading-none cursor-pointer'
              >
                {field.label}{' '}
                {field.required && <span className='text-destructive'>*</span>}
              </label>
            </div>
          );
        }
        if (field.type === 'select') {
          return (
            <Select
              value={rfField.value?.toString() || ''}
              onValueChange={rfField.onChange}
              disabled={field.readonly}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={field.placeholder || 'Select option...'}
                />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );
        }
        if (field.type === 'table') {
          return (
            <TableField
              field={field}
              value={(rfField.value as TableRowData[]) || []}
              onChange={rfField.onChange}
            />
          );
        }
        return <div>Unsupported field type: {field.type}</div>;
      }}
    />
  );
}
