import { ColumnDefinition } from './column-definition.model';

export interface GridConfig {
  columnDefs: ColumnDefinition[];
  pageSize?: number;
  rowSelection?: 'single' | 'multiple';
  pagination?: boolean;
}
