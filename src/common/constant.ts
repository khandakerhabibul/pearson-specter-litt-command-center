import { FilterOption } from './types';

export const CLIENTS: FilterOption[] = [
  { label: 'Chase', value: 'Chase' },
  { label: 'Wells Fargo', value: 'Wells Fargo' },
  { label: 'Nationstar', value: 'Nationstar' },
];

export const REGIONS: FilterOption[] = [
  { label: 'US.IL.Cook', value: 'US.IL.Cook' },
  { label: 'US.NY.Kings', value: 'US.NY.Kings' },
  { label: 'US.TX.Harris', value: 'US.TX.Harris' },
  { label: 'US.FL.Miami-Dade', value: 'US.FL.Miami-Dade' },
  { label: 'US.CA.Los Angeles', value: 'US.CA.Los Angeles' },
  { label: 'US.NJ.Essex', value: 'US.NJ.Essex' },
  { label: 'US.OH.Cuyahoga', value: 'US.OH.Cuyahoga' },
  { label: 'US.PA.Philadelphia', value: 'US.PA.Philadelphia' },
  { label: 'US.MI.Wayne', value: 'US.MI.Wayne' },
  { label: 'US.NV.Clark', value: 'US.NV.Clark' },
];

export const CATEGORIES: FilterOption[] = [
  { label: 'FC-Judicial', value: 'FC-Judicial' },
  { label: 'FC-NonJudicial', value: 'FC-NonJudicial' },
];

export const STATUSES: FilterOption[] = [
  { label: 'Pending', value: 'pending' },
  { label: 'In Progress', value: 'in-progress' },
];
