import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from 'src/environments/environment';
import { ApiResponse } from 'src/app/_models/common/api-response';
import { Blog } from 'src/app/_models/blog/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogUpdateService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  updateBlog(id: string, patch: Partial<Blog>): Observable<ApiResponse<Blog>> {
    const url = `${this.baseUrl}/updateBlog`;
    const params = new HttpParams().set('blog_id', id);
    return this.http.patch<ApiResponse<Blog>>(url, patch, { params });
  }
}
