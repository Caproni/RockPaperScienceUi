import { Component, inject } from '@angular/core';

import { AlertService } from 'src/app/_services/alert.service';

@Component({
  selector: 'app-rps-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css']
})
export class AlertWindowComponent {
  private readonly alertService = inject(AlertService);

  readonly alerts = this.alertService.alerts;

  dismiss(id: string): void {
    this.alertService.dismiss(id);
  }
}
