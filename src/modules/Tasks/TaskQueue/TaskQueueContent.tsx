'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { TaskFilters } from '../TaskFilters';
import TaskCard from './TaskCard';
import { Task } from '../task.types';
import { filterAndSortTasks } from '../utils/task-utils';

function TaskQueueContent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();

  useEffect(() => {
    fetch('/api/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setIsLoading(false);
      });
  }, []);

  const filteredAndSortedTasks = useMemo(() => {
    const clients = searchParams.getAll('client');
    const regions = searchParams.getAll('region');
    const categories = searchParams.getAll('category');
    const statuses = searchParams.getAll('status');
    const sortBy = searchParams.get('sort') || 'priority';

    return filterAndSortTasks(
      tasks,
      { clients, regions, categories, statuses },
      sortBy,
    );
  }, [tasks, searchParams]);

  if (isLoading)
    return (
      <div className='p-8 text-center text-muted-foreground'>
        Loading tasks...
      </div>
    );

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-end justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Command Center</h1>
          <p className='text-muted-foreground mt-1 text-sm'>
            Showing {filteredAndSortedTasks.length} of {tasks.length} tasks
          </p>
        </div>
      </div>

      <TaskFilters />

      <div className='flex flex-col gap-3 pb-8'>
        {filteredAndSortedTasks.map((task) => {
          return <TaskCard key={task.id} task={task} />;
        })}
        {filteredAndSortedTasks.length === 0 && (
          <div className='col-span-full py-12 text-center border rounded-lg bg-muted/20'>
            <h3 className='font-medium text-lg'>No tasks found</h3>
            <p className='text-sm text-muted-foreground mt-1'>
              Try adjusting your filters to see more results.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskQueueContent;
