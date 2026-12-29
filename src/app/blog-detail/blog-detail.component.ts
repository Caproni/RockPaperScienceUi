import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, Subject, switchMap, takeUntil } from 'rxjs';

import { Blog } from 'src/app/_models/blog/blog';
import { BlogReadService } from 'src/app/_services/api/blog/blog-read.service';

@Component({
  selector: 'app-rps-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.css'],
  imports: [RouterLink]
})
export class BlogDetailComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly blogReadService = inject(BlogReadService);
  private readonly destroy$ = new Subject<void>();

  readonly loaded = signal(false);
  readonly blog = signal<Blog | null>(null);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => params.get('id')),
        distinctUntilChanged(),
        switchMap((id) => {
          this.loaded.set(false);
          if (this.blogReadService.getBlog().length > 0) {
            return of(id);
          }
          return this.blogReadService.readBlog().pipe(
            map(() => id),
            catchError(() => {
              this.loaded.set(true);
              this.blog.set(null);
              return of(null);
            })
          );
        }),
        takeUntil(this.destroy$)
      )
      .subscribe((id) => {
        if (id !== null) {
          this.blog.set(this.blogReadService.getBlog().find((blog) => blog.id === id) ?? null);
          this.loaded.set(true);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
