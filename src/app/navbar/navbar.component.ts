import { Component, ElementRef, ViewChild } from '@angular/core';
import { Collapse } from 'bootstrap';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-rps-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [RouterLink, RouterLinkActive]
})
export class NavbarComponent {
  @ViewChild('navbarCollapse') navbarCollapse!: ElementRef<HTMLElement>;

  closeNavbar(): void {
    const element = this.navbarCollapse.nativeElement;
    if (element.classList.contains('show')) {
      Collapse.getOrCreateInstance(element).hide();
    }
  }
}
