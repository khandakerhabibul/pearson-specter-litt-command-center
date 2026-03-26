export interface Task {
  id: string;
  caseNumber: string;
  stepName: string;
  category: 'FC-Judicial' | 'FC-NonJudicial' | string;
  region: string;
  client: 'Chase' | 'Wells Fargo' | 'Nationstar' | string;
  priority: number;
  slaDeadline: string;
  assignedRole: 'processor' | 'attorney';
  status: 'pending' | 'in-progress' | string;
  borrower: string;
  propertyAddress: string;
  milestoneAtRisk: string;
  revenueAtRisk: number;
  schemaRef: string;
}
