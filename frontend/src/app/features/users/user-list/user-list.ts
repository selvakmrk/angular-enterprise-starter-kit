import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, CellClickedEvent } from 'ag-grid-community';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UserService, User } from '../../../core/services/user.service';

@Component({
  selector: 'app-user-list',
  imports: [AgGridModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  private gridApi?: GridApi;

  protected columnDefs: ColDef[] = [
    { field: 'name',   headerName: 'Name',   sortable: true, filter: true, flex: 1 },
    { field: 'email',  headerName: 'Email',  sortable: true, filter: true, flex: 1 },
    { field: 'role',   headerName: 'Role',   sortable: true, filter: true, width: 120 },
    { field: 'status', headerName: 'Status', sortable: true, filter: true, width: 120,
      cellRenderer: (params: { value: string }) =>
        `<span class="status-badge status-${params.value.toLowerCase()}">${params.value}</span>`,
    },
    {
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filter: false,
      cellRenderer: (params: { data: User }) =>
        `<button class="ag-action-btn" data-action="edit" data-id="${params.data.id}" aria-label="Edit ${params.data.name}">Edit</button>`,
    },
  ];

  protected rowData: User[] = [];

  ngOnInit(): void {
    this.userService.getUsers().subscribe(data => (this.rowData = data));
  }

  protected onGridReady(params: GridReadyEvent): void {
    this.gridApi = params.api;
    params.api.sizeColumnsToFit();
  }

  protected onCellClicked(event: CellClickedEvent): void {
    const target = event.event?.target as HTMLElement | null;
    if (target?.dataset?.['action'] === 'edit') {
      this.router.navigate(['/users/edit', target.dataset?.['id']]);
    }
  }

  protected exportCsv(): void {
    this.gridApi?.exportDataAsCsv();
  }

  protected addUser(): void {
    this.router.navigate(['/users/add']);
  }
}
