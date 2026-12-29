import { Injectable, signal } from '@angular/core';

import { Alert } from 'src/app/_models/common/alert';

const DEFAULT_DURATION_MS = 6000;

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private nextId = 0;
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly alertList = signal<Alert[]>([]);

  readonly alerts = this.alertList.asReadonly();

  add(type: Alert['type'], message: string, durationMs = DEFAULT_DURATION_MS): string {
    const id = `alert-${++this.nextId}`;
    this.alertList.update((alerts) => [...alerts, { id, type, message }]);

    if (durationMs > 0) {
      this.timers.set(
        id,
        setTimeout(() => this.dismiss(id), durationMs)
      );
    }
    return id;
  }

  error(message: string): string {
    return this.add('danger', message);
  }

  success(message: string): string {
    return this.add('success', message);
  }

  dismiss(id: string): void {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
    this.alertList.update((alerts) => alerts.filter((alert) => alert.id !== id));
  }

  clear(): void {
    for (const timer of this.timers.values()) {
      clearTimeout(timer);
    }
    this.timers.clear();
    this.alertList.set([]);
  }
}
