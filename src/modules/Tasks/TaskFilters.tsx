'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/Popover';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Filter } from 'lucide-react';
import { CATEGORIES, CLIENTS, REGIONS, STATUSES } from '@/common/constant';
import { FilterOption } from '@/common/types';

function MultiSelectFilter({
  title,
  options,
  paramKey,
}: {
  title: string;
  options: FilterOption[];
  paramKey: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const currentValues = searchParams.getAll(paramKey);

  const toggleOption = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const existing = params.getAll(paramKey);

    params.delete(paramKey);
    const newValues = existing.includes(value)
      ? existing.filter((v) => v !== value)
      : [...existing, value];

    newValues.forEach((v) => params.append(paramKey, v));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <Popover>
      <PopoverTrigger className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 border-dashed'>
        <Filter className='mr-2 h-4 w-4' />
        {title}
        {currentValues.length > 0 && (
          <>
            <span className='mx-2 h-4 border-l border-border'></span>
            <Badge variant='secondary' className='px-1 font-normal bg-muted'>
              {currentValues.length}
            </Badge>
          </>
        )}
      </PopoverTrigger>
      <PopoverContent className='w-[200px] p-2' align='start'>
        <div className='space-y-2'>
          {options.map((opt) => (
            <div key={opt.value} className='flex items-center space-x-2'>
              <Checkbox
                id={`${paramKey}-${opt.value}`}
                checked={currentValues.includes(opt.value)}
                onCheckedChange={() => toggleOption(opt.value)}
              />
              <label
                htmlFor={`${paramKey}-${opt.value}`}
                className='text-sm font-medium leading-none cursor-pointer'
              >
                {opt.label}
              </label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function TaskFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sortBy = searchParams.get('sort') || 'priority';

  const handleSortChange = (val: string | null) => {
    if (!val) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', val);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const hasFilters =
    Array.from(searchParams.keys()).filter((k) => k !== 'sort').length > 0;

  return (
    <div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between py-4'>
      <div className='flex flex-wrap items-center gap-2'>
        <MultiSelectFilter title='Client' options={CLIENTS} paramKey='client' />
        <MultiSelectFilter title='Region' options={REGIONS} paramKey='region' />
        <MultiSelectFilter
          title='Category'
          options={CATEGORIES}
          paramKey='category'
        />
        <MultiSelectFilter
          title='Status'
          options={STATUSES}
          paramKey='status'
        />

        {hasFilters && (
          <Button variant='ghost' className='h-8 px-2' onClick={clearFilters}>
            Clear Filters
          </Button>
        )}
      </div>

      <div className='flex items-center gap-2'>
        <span className='text-sm font-medium text-muted-foreground whitespace-nowrap'>
          Sort by:
        </span>
        <Select value={sortBy} onValueChange={handleSortChange}>
          <SelectTrigger className='w-[160px] h-8 text-sm'>
            <SelectValue placeholder='Sort tasks' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='priority'>Priority</SelectItem>
            <SelectItem value='slaDeadline'>SLA Deadline</SelectItem>
            <SelectItem value='revenueAtRisk'>Revenue at Risk</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
