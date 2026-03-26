'use client';

import React from 'react';

interface FormHeaderProps {
  title: string;
  description: string;
}

export function FormHeader({ title, description }: FormHeaderProps) {
  return (
    <div className='mb-6 pb-6 border-b'>
      <h3 className='text-lg font-medium'>{title}</h3>
      <p className='text-sm text-muted-foreground mt-1'>{description}</p>
    </div>
  );
}
