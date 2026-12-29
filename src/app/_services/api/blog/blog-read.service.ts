import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, map, Observable, shareReplay, tap, throwError } from 'rxjs';

import { ApiResponse } from 'src/app/_models/common/api-response';
import { Blog } from 'src/app/_models/blog/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogReadService {
  private readonly http = inject(HttpClient);
  private readonly contentSubject = new BehaviorSubject<Blog[]>([]);

  getBlog(): Blog[] {
    return [...this.contentSubject.value];
  }

  readBlog(): Observable<Blog[]> {
    const url = '/assets/blogs.json';
    return this.http.get<ApiResponse<Blog[]>>(url).pipe(
      map((response) => {
        if (!response.success || !Array.isArray(response.content)) {
          throw new Error(response.message || 'Failed to load blog posts.');
        }
        return response.content;
      }),
      tap((blogs) => this.contentSubject.next([...blogs])),
      catchError((error: unknown) => {
        this.contentSubject.next([]);
        return throwError(() => error);
      }),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }
}
