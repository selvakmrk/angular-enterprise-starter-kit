import { ColDef } from 'ag-grid-community';

/** Extended column definition with optional display metadata. */
export interface ColumnDefinition extends ColDef {
  /** Whether this column is visible by default. */
  visible?: boolean;
}
