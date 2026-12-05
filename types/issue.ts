export type IssueCategory =
  | 'Wi-Fi'
  | 'Hardware'
  | 'Software'
  | 'Laboratory'
  | 'Classroom'
  | 'Other';

export type IssuePriority = 'Low' | 'Medium' | 'High';

export type IssueStatus = 'Open' | 'In Progress' | 'Resolved';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  priority: IssuePriority;
  status: IssueStatus;
  created_at: string;
  updated_at: string;
}

export interface CreateIssueInput {
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  priority: IssuePriority;
}

export const CATEGORIES: IssueCategory[] = [
  'Wi-Fi',
  'Hardware',
  'Software',
  'Laboratory',
  'Classroom',
  'Other',
];

export const PRIORITIES: IssuePriority[] = ['Low', 'Medium', 'High'];

export const STATUSES: IssueStatus[] = ['Open', 'In Progress', 'Resolved'];
