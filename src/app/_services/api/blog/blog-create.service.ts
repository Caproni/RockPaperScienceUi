import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Blog } from 'src/app/_models/blog/blog';
import { ApiResponse } from 'src/app/_models/common/api-response';
import { AppConfigService } from 'src/app/_services/app-config.service';

@Injectable({
  providedIn: 'root'
})
export class BlogCreateService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(AppConfigService);

  createBlog(medium: Blog): Observable<ApiResponse<Blog>> {
    const url = `${this.config.apiUrl}/createBlog`;
    return this.http.post<ApiResponse<Blog>>(url, medium);
  }
}
