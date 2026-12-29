import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { NavbarComponent } from './navbar/navbar.component';
import { AlertWindowComponent } from './alert/alert.component';

@Component({
  selector: 'app-rps-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, NavbarComponent, AlertWindowComponent]
})
export class AppComponent {
  title = 'Rock Paper Science';

  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.mainContent()?.nativeElement.focus());
  }
}
