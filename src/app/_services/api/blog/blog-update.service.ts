import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AppConfigService } from 'src/app/_services/app-config.service';
import { ApiResponse } from 'src/app/_models/common/api-response';
import { Blog } from 'src/app/_models/blog/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogUpdateService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(AppConfigService);

  updateBlog(id: string, patch: Partial<Blog>): Observable<ApiResponse<Blog>> {
    const url = `${this.config.apiUrl}/updateBlog`;
    const params = new HttpParams().set('blog_id', id);
    return this.http.patch<ApiResponse<Blog>>(url, patch, { params });
  }
}
