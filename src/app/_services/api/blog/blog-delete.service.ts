import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from 'src/app/_models/common/api-response';
import { AppConfigService } from 'src/app/_services/app-config.service';

@Injectable({
  providedIn: 'root'
})
export class BlogDeleteService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(AppConfigService);

  deleteBlog(id: string): Observable<ApiResponse<unknown>> {
    const url = `${this.config.apiUrl}/deleteBlog`;
    const params = new HttpParams().set('blog_id', id);
    return this.http.delete<ApiResponse<unknown>>(url, { params });
  }
}
