import { useState, useEffect } from 'react';
import { Task } from '../task.types';
import { TaskSchema, FormData } from '@/common/types';

export function useTaskDetail(taskId: string | null) {
  const [task, setTask] = useState<Task | null>(null);
  const [schema, setSchema] = useState<TaskSchema | null>(null);
  const [data, setData] = useState<FormData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // NOTE - Reset state when taskId changes or is removed
    const resetState = () => {
      setTask(null);
      setSchema(null);
      setData(null);
      setError(null);
      setIsLoading(false);
    };

    if (!taskId) {
      resetState();
      return;
    }

    let isMounted = true;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // NOTE - Fetch the task context
        // In a real-world scenario, we might have a direct /api/tasks/${taskId} endpoint
        const tasksRes = await fetch('/api/tasks');
        if (!tasksRes.ok) throw new Error('Failed to fetch tasks');

        const tasks: Task[] = await tasksRes.json();
        const foundTask = tasks?.find((t) => t?.id === taskId);

        if (!foundTask) throw new Error('Task not found');
        if (!isMounted) return;

        setTask(foundTask);

        // NOTE - Fetch schema and data in parallel based on the task context
        const [schemaRes, dataRes] = await Promise.all([
          fetch(`/api/task-schemas/${foundTask.schemaRef}`),
          fetch(`/api/task-data/${taskId}`),
        ]);

        if (!schemaRes.ok) throw new Error('Failed to load task schema');
        if (!dataRes.ok) throw new Error('Failed to load task data');

        const [schemaJson, dataJson] = await Promise.all([
          schemaRes.json(),
          dataRes.json(),
        ]);

        if (isMounted) {
          setSchema(schemaJson);
          setData(dataJson || {});
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          const errorMessage =
            err instanceof Error ? err.message : 'An unexpected error occurred';
          setError(errorMessage);
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [taskId]);

  return { task, schema, data, isLoading, error };
}
