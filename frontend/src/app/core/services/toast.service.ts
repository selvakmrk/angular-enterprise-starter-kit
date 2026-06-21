import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ToastMessage } from '../../shared/models/toast/toast.model';

export type { ToastMessage };

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly messages$ = new Subject<ToastMessage>();

  get messages(): Observable<ToastMessage> {
    return this.messages$.asObservable();
  }

  show(message: string, type: ToastMessage['type'] = 'info'): void {
    this.messages$.next({ message, type });
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  warn(message: string): void {
    this.show(message, 'warn');
  }
}
