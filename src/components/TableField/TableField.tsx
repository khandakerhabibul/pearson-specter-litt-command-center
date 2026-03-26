'use client';

import { Field, TableRowData, FieldValue } from '@/common/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/Table';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';

interface TableFieldProps {
  field: Field;
  value: TableRowData[];
  onChange: (value: TableRowData[]) => void;
}

export function TableField({ field, value = [], onChange }: TableFieldProps) {
  const handleUpdate = (
    rowIndex: number,
    colKey: string,
    newValue: FieldValue,
  ) => {
    const updated = [...value];
    updated[rowIndex] = { ...updated[rowIndex], [colKey]: newValue };
    onChange(updated);
  };

  return (
    <div className='rounded-md border bg-card overflow-hidden shadow-sm'>
      <Table>
        <TableHeader className='bg-muted/50'>
          <TableRow>
            {field.columns?.map((col) => (
              <TableHead
                key={col.key}
                className='h-9 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap'
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {!value || value.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={field.columns?.length || 1}
                className='h-20 text-center text-muted-foreground text-sm'
              >
                No data.
              </TableCell>
            </TableRow>
          ) : (
            value.map((row, rIdx) => (
              <TableRow key={rIdx} className='hover:bg-muted/30'>
                {field.columns?.map((col) => {
                  const isEditable = field.editableColumns?.includes(col.key);
                  const cellValue = row[col.key];

                  if (isEditable) {
                    if (
                      col.type === 'text' ||
                      col.type === 'number' ||
                      col.type === 'date'
                    ) {
                      return (
                        <TableCell key={col.key} className='p-1.5 align-middle'>
                          <Input
                            type={col.type}
                            value={(cellValue as string | number) ?? ''}
                            onChange={(e) =>
                              handleUpdate(
                                rIdx,
                                col.key,
                                col.type === 'number'
                                  ? Number(e.target.value)
                                  : e.target.value,
                              )
                            }
                            className='h-8 min-w-[120px] shadow-none bg-background focus-visible:ring-1 focus-visible:ring-offset-0 text-sm px-2'
                          />
                        </TableCell>
                      );
                    }
                    if (col.type === 'checkbox') {
                      return (
                        <TableCell
                          key={col.key}
                          className='p-2 text-center align-middle'
                        >
                          <div className='flex justify-center'>
                            <Checkbox
                              checked={cellValue === true}
                              onCheckedChange={(
                                checked: boolean | 'indeterminate',
                              ) =>
                                handleUpdate(rIdx, col.key, checked === true)
                              }
                            />
                          </div>
                        </TableCell>
                      );
                    }
                    if (col.type === 'select') {
                      return (
                        <TableCell key={col.key} className='p-1.5 align-middle'>
                          <Select
                            value={(cellValue as string) ?? ''}
                            onValueChange={(v: string | null) =>
                              handleUpdate(rIdx, col.key, v)
                            }
                          >
                            <SelectTrigger className='h-8 min-w-[140px] shadow-none bg-background text-sm px-2 focus:ring-1 focus:ring-offset-0'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {col.options?.map((opt) => (
                                <SelectItem
                                  key={opt}
                                  value={opt}
                                  className='text-sm'
                                >
                                  {opt}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      );
                    }
                  }

                  // Read-only cell
                  if (col.type === 'checkbox') {
                    return (
                      <TableCell
                        key={col.key}
                        className='p-2 text-center text-muted-foreground align-middle text-sm'
                      >
                        {cellValue ? 'Yes' : 'No'}
                      </TableCell>
                    );
                  }

                  return (
                    <TableCell
                      key={col.key}
                      className='p-3 text-sm text-foreground align-middle truncate max-w-[200px]'
                      title={cellValue as string | undefined}
                    >
                      {cellValue != null ? String(cellValue) : null}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
