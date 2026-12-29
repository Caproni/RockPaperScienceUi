import { Component } from '@angular/core';

import { BlogListComponent } from 'src/app/blog-list/blog-list.component';

@Component({
  selector: 'app-rps-climate',
  templateUrl: './climate.component.html',
  styleUrls: ['./climate.component.css'],
  imports: [BlogListComponent]
})
export class ClimateComponent {
  constructor() {}
}
