export interface User {
  id: string;
  name: string;
  role: 'processor' | 'attorney';
}

export interface TaskSchema {
  schemaRef: string;
  title: string;
  description: string;
  sections: Section[];
  actions: Action[];
  roleVisibility: Record<string, RoleRules>;
}

export interface Section {
  key: string;
  heading: string;
  fields: Field[];
}

export interface Field {
  key: string;
  label: string;
  type:
    | 'text'
    | 'textarea'
    | 'select'
    | 'checkbox'
    | 'date'
    | 'number'
    | 'currency'
    | 'table';
  readonly?: boolean;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  visibleWhen?: {
    field: string;
    equals?: string | boolean;
    notEquals?: string | boolean;
  };
  columns?: Column[];
  editableColumns?: string[];
}

export interface Column {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'currency' | 'checkbox' | 'select';
  options?: string[];
}

export interface Action {
  key: string;
  label: string;
  variant: 'primary' | 'secondary' | 'outline' | 'destructive';
  requiresAllRequired?: boolean;
}

export interface RoleRules {
  hiddenFields: string[];
  hiddenSections?: string[];
  disabledActions: string[];
}

export type FieldValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | TableRowData[];
export type TableRowData = Record<string, FieldValue>;
export type FormData = Record<string, FieldValue>;
export type ButtonVariants =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link';

export interface FilterOption {
  label: string;
  value: string;
}
