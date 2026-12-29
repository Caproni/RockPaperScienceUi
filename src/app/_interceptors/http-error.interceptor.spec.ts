import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AlertService } from 'src/app/_services/alert.service';
import { httpErrorInterceptor } from './http-error.interceptor';

describe('httpErrorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let alerts: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([httpErrorInterceptor])), provideHttpClientTesting()]
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    alerts = TestBed.inject(AlertService);
  });

  afterEach(() => {
    httpMock.verify();
    alerts.clear();
  });

  it('should show an alert on HTTP errors', () => {
    http.get('/api/readBlog').subscribe({ error: () => undefined });
    httpMock.expectOne('/api/readBlog').flush('Error', { status: 500, statusText: 'Server Error' });

    expect(alerts.alerts().length).toBe(1);
    expect(alerts.alerts()[0].message).toContain('500');
  });

  it('should not show an alert for /config.json', () => {
    http.get('/config.json').subscribe({ error: () => undefined });
    httpMock.expectOne('/config.json').flush('Not found', { status: 404, statusText: 'Not Found' });

    expect(alerts.alerts()).toEqual([]);
  });
});
