export interface Alert {
  id: string;
  type: 'success' | 'info' | 'warning' | 'danger';
  message: string;
}
