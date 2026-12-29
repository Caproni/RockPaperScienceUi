import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AlertWindowComponent } from './alert/alert.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, AppComponent, NavbarComponent, AlertWindowComponent]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it(`should have as title 'Rock Paper Science'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toEqual('Rock Paper Science');
  });

  it('should render the skip link, navbar, main landmark, alert container, and footer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled: HTMLElement = fixture.nativeElement;
    expect(compiled.querySelector('.visually-hidden-focusable')?.textContent).toContain('Skip to main content');
    expect(compiled.querySelector('.navbar-brand')?.textContent).toContain('Rock Paper Science');
    expect(compiled.querySelector('main#main-content router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-rps-alert')).toBeTruthy();
    expect(compiled.querySelector('footer.footer')?.textContent).toContain('2026');
  });
});
