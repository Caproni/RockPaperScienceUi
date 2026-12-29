import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertService } from 'src/app/_services/alert.service';
import { AlertWindowComponent } from './alert.component';

describe('AlertWindowComponent', () => {
  let component: AlertWindowComponent;
  let fixture: ComponentFixture<AlertWindowComponent>;
  let alerts: AlertService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertWindowComponent]
    }).compileComponents();

    alerts = TestBed.inject(AlertService);
    fixture = TestBed.createComponent(AlertWindowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => alerts.clear());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render and dismiss alerts', () => {
    alerts.error('Something went wrong');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Something went wrong');

    component.dismiss(component.alerts()[0].id);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Something went wrong');
  });
});
