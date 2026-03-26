'use client';

import { Suspense } from 'react';
import TaskQueueContent from './TaskQueueContent';

export function TaskQueue() {
  return (
    <Suspense
      fallback={
        <div className='p-8 text-center text-muted-foreground'>
          Loading Command Center...
        </div>
      }
    >
      <TaskQueueContent />
    </Suspense>
  );
}
