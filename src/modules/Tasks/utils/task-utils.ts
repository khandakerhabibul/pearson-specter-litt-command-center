import { Task } from '@/modules/Tasks/task.types';

export function filterAndSortTasks(
  tasks: Task[],
  filters: {
    clients: string[];
    regions: string[];
    categories: string[];
    statuses: string[];
  },
  sortBy: string,
) {
  let result = [...tasks];

  if (filters.clients.length > 0)
    result = result.filter((t) => filters.clients.includes(t.client));
  if (filters.regions.length > 0)
    result = result.filter((t) => filters.regions.includes(t.region));
  if (filters.categories.length > 0)
    result = result.filter((t) => filters.categories.includes(t.category));
  if (filters.statuses.length > 0)
    result = result.filter((t) => filters.statuses.includes(t.status));

  result.sort((a, b) => {
    if (sortBy === 'priority') {
      return b.priority - a.priority;
    } else if (sortBy === 'revenueAtRisk') {
      return b.revenueAtRisk - a.revenueAtRisk;
    } else if (sortBy === 'slaDeadline') {
      return (
        new Date(a.slaDeadline).getTime() - new Date(b.slaDeadline).getTime()
      );
    }
    return 0;
  });

  return result;
}
