import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-rps-no-page',
  templateUrl: './no-page.component.html',
  styleUrls: ['./no-page.component.css'],
  imports: [RouterLink]
})
export class NoPageComponent {
  constructor() {}
}
