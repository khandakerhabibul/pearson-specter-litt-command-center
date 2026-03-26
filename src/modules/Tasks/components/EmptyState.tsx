import React from 'react';

export function EmptyState() {
  return (
    <div className='flex-1 flex flex-col items-center justify-center py-12 text-muted-foreground/60 text-sm italic font-medium'>
      Unable to retrieve detailed information for this task.
    </div>
  );
}
