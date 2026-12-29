import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { BlogListComponent } from 'src/app/blog-list/blog-list.component';

@Component({
  selector: 'app-rps-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css'],
  imports: [RouterLink, BlogListComponent]
})
export class CategoryComponent {
  private readonly route = inject(ActivatedRoute);

  readonly title = toSignal(this.route.data.pipe(map((data) => data['title'] as string)), {
    initialValue: ''
  });
  readonly theme = toSignal(this.route.data.pipe(map((data) => data['theme'] as string)), {
    initialValue: ''
  });
}
