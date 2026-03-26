'use client';

import { useUser } from '../../context/UserProvider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';

export function Header() {
  const { user, setRole, isLoading } = useUser();

  return (
    <header className='sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
      <div className='container flex h-14 items-center justify-between px-4'>
        <div className='flex items-center gap-2 font-bold text-lg'>
          <span className='hidden sm:inline-block'>Pearson Specter Litt</span>
          <span className='sm:hidden'>PSL</span>
        </div>

        <div className='flex items-center gap-4'>
          {!isLoading && user && (
            <div className='flex items-center gap-2'>
              <span className='text-sm font-medium text-muted-foreground hidden sm:inline-block'>
                Role:
              </span>
              <Select
                value={user.role}
                onValueChange={(val) => {
                  if (val === 'processor' || val === 'attorney') setRole(val);
                }}
              >
                <SelectTrigger className='w-[130px] h-8 text-sm'>
                  <SelectValue placeholder='Select role' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='processor'>Processor</SelectItem>
                  <SelectItem value='attorney'>Attorney</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
