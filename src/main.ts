import { enableProdMode, inject, provideAppInitializer } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HttpInterceptorFn, provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { AppConfigService } from './app/_services/app-config.service';
import { httpErrorInterceptor } from './app/_interceptors/http-error.interceptor';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

function bootstrap(interceptors: HttpInterceptorFn[] = []) {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
      provideHttpClient(withXhr(), withInterceptors([...interceptors, httpErrorInterceptor])),
      provideAppInitializer(() => inject(AppConfigService).load())
    ]
  });
}

const app = environment.production
  ? bootstrap()
  : import('./app/_interceptors/dev-mock-api.interceptor').then(({ devMockApiInterceptor }) =>
      bootstrap([devMockApiInterceptor])
    );

app.catch((err) => console.error(err));
