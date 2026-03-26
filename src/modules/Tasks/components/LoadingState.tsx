import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingState() {
  return (
    <div className='flex-1 flex flex-col items-center justify-center py-12 space-y-4 animate-in fade-in duration-500'>
      <Loader2 className='h-8 w-8 animate-spin text-primary' />
      <p className='text-sm font-medium text-muted-foreground'>
        Gathering task details...
      </p>
    </div>
  );
}
