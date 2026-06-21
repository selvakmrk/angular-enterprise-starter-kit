export type ToastType = 'info' | 'success' | 'warn' | 'error';

export interface ToastMessage {
  message: string;
  type?: ToastType;
}
