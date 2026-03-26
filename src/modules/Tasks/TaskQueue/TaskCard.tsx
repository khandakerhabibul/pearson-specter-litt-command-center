'use client';

import React, { useMemo } from 'react';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/common/helper';
import { Task } from '../task.types';

type Props = {
  task: Task;
};

function TaskCard({ task }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleTaskClick = (taskId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('taskId', taskId);
    router.push(`${pathname}?${params.toString()}`);
  };

  const urgencyColor = useMemo(() => {
    // NOTE - Calculate urgency relative to a baseline or current time, If we want relative to the task's SLA
    const hoursUntilDeadline =
      (new Date(task.slaDeadline).getTime() - new Date().getTime()) /
      (1000 * 60 * 60);

    let color = 'bg-green-100 text-green-800 hover:bg-green-100';

    if (hoursUntilDeadline < 24)
      color = 'bg-red-100 text-red-800 hover:bg-red-100';
    else if (hoursUntilDeadline < 72)
      color = 'bg-amber-100 text-amber-800 hover:bg-amber-100';

    return color;
  }, [task]);

  return (
    <Card
      key={task.id}
      className={`cursor-pointer hover:border-primary/50 transition-colors ${searchParams.get('taskId') === task.id ? 'ring-2 ring-primary border-transparent' : ''}`}
      onClick={() => handleTaskClick(task.id)}
    >
      <CardHeader className='pb-3'>
        <div className='flex justify-between items-start mb-2'>
          <Badge variant='outline' className='font-medium text-xs bg-muted/50'>
            {task.client} {task.region && `· ${task.region}`}
          </Badge>
          <Badge
            variant={task.status === 'pending' ? 'default' : 'secondary'}
            className='uppercase text-[10px] tracking-wider'
          >
            {task.status}
          </Badge>
        </div>
        <CardTitle className='text-lg leading-tight'>{task.stepName}</CardTitle>
        <CardDescription className='text-xs pt-2 font-mono'>
          <span className='font-semibold text-foreground/80'>
            {task.caseNumber}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-3 text-sm'>
          <div className='flex justify-between border-b pb-2'>
            <span className='text-muted-foreground'>Borrower:</span>
            <span className='font-medium truncate ml-2'>{task.borrower}</span>
          </div>
          <div className='flex justify-between items-center pb-2 border-b'>
            <span className='text-muted-foreground'>At Risk:</span>
            <span className='font-semibold text-destructive'>
              {formatCurrency(task.revenueAtRisk)}
            </span>
          </div>
          <div className='flex justify-between items-center text-xs pt-1'>
            <span className='text-muted-foreground'>SLA Deadline:</span>
            <Badge variant='secondary' className={`${urgencyColor} border-0`}>
              {new Date(task.slaDeadline).toLocaleDateString()}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TaskCard;
