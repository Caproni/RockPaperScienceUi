import { Component } from '@angular/core';

import { BlogListComponent } from 'src/app/blog-list/blog-list.component';

@Component({
  selector: 'app-rps-poetry-prose',
  templateUrl: './poetry-prose.component.html',
  styleUrls: ['./poetry-prose.component.css'],
  imports: [BlogListComponent]
})
export class PoetryProseComponent {
  constructor() {}
}
