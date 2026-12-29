import { Component, computed, inject, input, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { Blog } from 'src/app/_models/blog/blog';
import { BlogReadService } from 'src/app/_services/api/blog/blog-read.service';

@Component({
  selector: 'app-rps-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.css'],
  imports: [RouterLink]
})
export class BlogListComponent implements OnInit, OnDestroy {
  readonly theme = input<string | undefined>(undefined);

  private readonly blogReadService = inject(BlogReadService);
  private readonly destroy$ = new Subject<void>();

  readonly loaded = signal(false);
  readonly blogs = signal<Blog[]>([]);
  readonly errorMessage = signal<string | null>(null);

  readonly filteredBlogs = computed(() => {
    const theme = this.theme();
    return theme ? this.blogs().filter((blog) => blog.theme === theme) : this.blogs();
  });

  ngOnInit(): void {
    this.blogReadService
      .readBlog()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blogs) => {
          this.blogs.set(blogs);
          this.loaded.set(true);
          this.errorMessage.set(null);
        },
        error: (error: unknown) => {
          this.loaded.set(false);
          this.errorMessage.set(error instanceof Error ? error.message : 'Unable to load articles.');
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
