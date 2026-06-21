import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-common-grid',
  imports: [AgGridModule],
  templateUrl: './common-grid.html',
  styleUrl: './common-grid.scss',
})
export class CommonGrid {
  @Input() columnDefs: ColDef[] = [];
  @Input() rowData: unknown[] = [];
  @Input() pageSize = 10;

  @Output() rowClicked = new EventEmitter<unknown>();

  protected onCellClicked(event: unknown): void {
    this.rowClicked.emit(event);
  }
}
