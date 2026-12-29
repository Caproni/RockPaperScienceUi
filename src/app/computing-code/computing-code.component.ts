import { Component } from '@angular/core';

import { BlogListComponent } from 'src/app/blog-list/blog-list.component';

@Component({
  selector: 'app-rps-computing-code',
  templateUrl: './computing-code.component.html',
  styleUrls: ['./computing-code.component.css'],
  imports: [BlogListComponent]
})
export class ComputingCodeComponent {
  constructor() {}
}
