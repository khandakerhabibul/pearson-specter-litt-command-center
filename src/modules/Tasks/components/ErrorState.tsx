import React from 'react';
import { AlertCircle } from 'lucide-react';

export function ErrorState({ message }: { message: string }) {
  return (
    <div className='flex-1 flex flex-col items-center justify-center py-12 px-4 text-center space-y-4 animate-in zoom-in-95 duration-300'>
      <div className='p-3 rounded-full bg-destructive/10 text-destructive'>
        <AlertCircle className='h-10 w-10' />
      </div>
      <div className='space-y-2 max-w-[280px]'>
        <h3 className='font-semibold text-foreground'>Failed to load task</h3>
        <p className='text-sm text-muted-foreground leading-relaxed'>
          {message}
        </p>
      </div>
    </div>
  );
}
