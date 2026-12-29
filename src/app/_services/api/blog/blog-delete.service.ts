import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from 'src/app/_models/common/api-response';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BlogDeleteService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  deleteBlog(id: string): Observable<ApiResponse<unknown>> {
    const url = `${this.baseUrl}/deleteBlog`;
    const params = new HttpParams().set('blog_id', id);
    return this.http.delete<ApiResponse<unknown>>(url, { params });
  }
}
