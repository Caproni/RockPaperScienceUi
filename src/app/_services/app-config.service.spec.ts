import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { AppConfigService } from './app-config.service';

describe('AppConfigService', () => {
  let service: AppConfigService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
    });
    service = TestBed.inject(AppConfigService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should use the environment default before loading runtime config', () => {
    expect(service.apiUrl).toBe(environment.apiUrl);
  });

  it('should use apiUrl from /config.json when available', async () => {
    const load = service.load();
    httpMock.expectOne('/config.json').flush({ apiUrl: 'https://staging.example.com/api' });
    await load;

    expect(service.apiUrl).toBe('https://staging.example.com/api');
  });

  it('should keep the default when /config.json fails', async () => {
    const load = service.load();
    httpMock.expectOne('/config.json').flush('Not found', { status: 404, statusText: 'Not Found' });
    await load;

    expect(service.apiUrl).toBe(environment.apiUrl);
  });
});
