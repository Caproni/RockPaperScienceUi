import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { BlogReadService } from 'src/app/_services/api/blog/blog-read.service';
import { Blog } from 'src/app/_models/blog/blog';

@Component({
  selector: 'app-rps-meta',
  templateUrl: './meta.component.html',
  styleUrls: ['./meta.component.css'],
  imports: [RouterLink]
})
export class MetaComponent implements OnInit, OnDestroy {
  private readonly blogReadService = inject(BlogReadService);
  private readonly destroy$ = new Subject<void>();

  readonly loadedBlogs = signal(false);
  readonly blogs = signal<Blog[]>([]);
  readonly errorMessage = signal<string | null>(null);
  readonly selectedTheme = signal('All');

  readonly themes = computed(() => ['All', ...new Set(this.blogs().map((blog) => blog.theme))]);
  readonly filteredBlogs = computed(() => {
    const theme = this.selectedTheme();
    return theme === 'All' ? this.blogs() : this.blogs().filter((blog) => blog.theme === theme);
  });

  ngOnInit(): void {
    this.blogReadService
      .readBlog()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blogs) => {
          this.blogs.set(blogs);
          this.loadedBlogs.set(true);
          this.errorMessage.set(null);
        },
        error: (error: unknown) => {
          this.loadedBlogs.set(false);
          this.errorMessage.set(error instanceof Error ? error.message : 'Unable to load blog posts.');
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onThemeChange(event: Event): void {
    this.selectedTheme.set((event.target as HTMLSelectElement).value);
  }
}
