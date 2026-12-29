import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { AlertService } from 'src/app/_services/alert.service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const alerts = inject(AlertService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (!req.url.includes('/config.json') && error instanceof HttpErrorResponse) {
        const message =
          error.status === 0
            ? 'Unable to reach the server. Please check your connection.'
            : `Request failed (${error.status}). Please try again.`;
        alerts.error(message);
      }
      return throwError(() => error);
    })
  );
};
