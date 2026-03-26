import React from 'react';
import { useSearchParams } from 'next/navigation';
import { TaskQueue } from './TaskQueue';
import { TaskDetail } from './TaskDetail';

function TaskMain() {
  const searchParams = useSearchParams();
  const taskId = searchParams.get('taskId');

  return (
    <div className='flex w-full h-[calc(100vh-3.5rem)] overflow-hidden'>
      {/* NOTE - Left panel - Task Queue */}
      <div
        className={`w-full ${taskId ? 'hidden lg:block lg:w-[450px] xl:w-[500px] shrink-0' : 'block'} border-r bg-muted/10 overflow-y-auto px-6 py-0`}
      >
        <TaskQueue />
      </div>

      {/* NOTE - Right panel - Task Detail */}
      {taskId && (
        <div className='flex-1 overflow-hidden relative z-10'>
          <TaskDetail />
        </div>
      )}
    </div>
  );
}

export default TaskMain;
