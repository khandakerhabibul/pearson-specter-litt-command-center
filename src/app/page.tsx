'use client';

import { Suspense } from 'react';
import TaskMain from '@/modules/Tasks/TaskMain';

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className='p-8 text-center text-muted-foreground'>
          Loading workspace...
        </div>
      }
    >
      <TaskMain />
    </Suspense>
  );
}
