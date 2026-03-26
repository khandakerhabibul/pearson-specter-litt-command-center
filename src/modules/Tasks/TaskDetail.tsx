'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import { useTaskDetail } from './hooks/useTaskDetail';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { EmptyState } from './components/EmptyState';
import { SchemaForm } from '@/components/SchemaForm';

/**
 * NOTE - TaskDetail component provides a sliding overlay for viewing and editing task specifics.
 * It encapsulates the data fetching logic via useTaskDetail hook and manages the display
 * of the SchemaForm within a focused context.
 */
export function TaskDetail() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const taskId = searchParams.get('taskId');

  const { task, schema, data, isLoading, error } = useTaskDetail(taskId);

  const handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('taskId');
    router.replace(`${pathname}?${params.toString()}`);
  };

  if (!taskId) return null;

  return (
    <div className='h-full flex flex-col pt-0 bg-background border-l relative animate-in slide-in-from-right-8 duration-300 shadow-2xl'>
      {/* NOTE - Header section with sticky positioning and backdrop effect */}
      <header className='sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
        <div className='space-y-1'>
          <h2 className='text-xl font-semibold tracking-tight text-foreground'>
            {task?.stepName || 'Task Details'}
          </h2>
          {task && (
            <p className='text-sm font-medium text-muted-foreground'>
              {task.borrower} <span className='mx-1.5 opacity-40'>/</span>{' '}
              {task.caseNumber}
            </p>
          )}
        </div>
        <Button
          variant='ghost'
          size='icon'
          onClick={handleClose}
          className='rounded-full hover:bg-muted/80'
          aria-label='Close task details'
        >
          <X className='h-5 w-5' />
        </Button>
      </header>

      {/* NOTE - Main content area with scroll support */}
      <main className='flex-1 overflow-y-auto min-h-0'>
        <div className='p-6 h-full flex flex-col'>
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} />
          ) : schema && data && task ? (
            <SchemaForm
              schema={schema}
              initialData={data}
              taskId={taskId}
              onClose={handleClose}
            />
          ) : (
            <EmptyState />
          )}
        </div>
      </main>
    </div>
  );
}
