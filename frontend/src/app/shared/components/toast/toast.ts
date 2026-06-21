import { Component, OnInit, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ToastService } from '../../../core/services/toast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-toast',
  imports: [MatSnackBarModule],
  template: '',
})
export class Toast implements OnInit {
  private readonly toastService = inject(ToastService);
  private readonly snackBar = inject(MatSnackBar);

  constructor() {
    this.toastService.messages
      .pipe(takeUntilDestroyed())
      .subscribe(msg => {
        this.snackBar.open(msg.message, 'Close', {
          duration: 4000,
          panelClass: [`snack-${msg.type ?? 'info'}`],
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
      });
  }

  ngOnInit(): void {}
}
