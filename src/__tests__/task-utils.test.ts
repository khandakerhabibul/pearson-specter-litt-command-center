import { describe, it, expect } from 'vitest';
import { Task } from '@/modules/Tasks/task.types';
import { filterAndSortTasks } from '@/modules/Tasks/utils/task-utils';

const mockTasks: Task[] = [
  {
    id: '1',
    priority: 10,
    revenueAtRisk: 5000,
    slaDeadline: '2026-04-01T10:00:00Z',
    client: 'Chase',
    region: 'US.IL',
    category: 'FC-Judicial',
    status: 'pending',
    stepName: 'Review',
    caseNumber: '1',
    borrower: 'A',
    assignedRole: 'processor',
    propertyAddress: '123',
    milestoneAtRisk: 'Title',
    schemaRef: 'ref',
  },
  {
    id: '2',
    priority: 20,
    revenueAtRisk: 10000,
    slaDeadline: '2026-03-01T10:00:00Z',
    client: 'Wells Fargo',
    region: 'US.NY',
    category: 'FC-NonJudicial',
    status: 'in-progress',
    stepName: 'File',
    caseNumber: '2',
    borrower: 'B',
    assignedRole: 'attorney',
    propertyAddress: '456',
    milestoneAtRisk: 'Complaint',
    schemaRef: 'ref',
  },
  {
    id: '3',
    priority: 5,
    revenueAtRisk: 2000,
    slaDeadline: '2026-05-01T10:00:00Z',
    client: 'Chase',
    region: 'US.NY',
    category: 'FC-Judicial',
    status: 'pending',
    stepName: 'Review',
    caseNumber: '3',
    borrower: 'C',
    assignedRole: 'processor',
    propertyAddress: '789',
    milestoneAtRisk: 'Title',
    schemaRef: 'ref',
  },
];

describe('filterAndSortTasks', () => {
  it('filters by multiple clients', () => {
    const result = filterAndSortTasks(
      mockTasks,
      { clients: ['Chase'], regions: [], categories: [], statuses: [] },
      'priority',
    );
    expect(result).toHaveLength(2);
    expect(result.map((t) => t.id)).toEqual(['1', '3']);
  });

  it('sorts by revenue at risk', () => {
    const result = filterAndSortTasks(
      mockTasks,
      { clients: [], regions: [], categories: [], statuses: [] },
      'revenueAtRisk',
    );
    expect(result[0].id).toBe('2'); // 10000
    expect(result[1].id).toBe('1'); // 5000
    expect(result[2].id).toBe('3'); // 2000
  });

  it('sorts by sla deadline (sooner first)', () => {
    const result = filterAndSortTasks(
      mockTasks,
      { clients: [], regions: [], categories: [], statuses: [] },
      'slaDeadline',
    );
    expect(result[0].id).toBe('2'); // March
    expect(result[1].id).toBe('1'); // April
    expect(result[2].id).toBe('3'); // May
  });
});
