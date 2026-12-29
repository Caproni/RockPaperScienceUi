import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { CategoryComponent } from './category.component';

describe('CategoryComponent', () => {
  let component: CategoryComponent;
  let fixture: ComponentFixture<CategoryComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { data: of({ title: 'Biology', theme: 'biology' }) } }
      ]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CategoryComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should display the route title and pass the theme to the article list', () => {
    fixture.detectChanges();
    expect(component.title()).toBe('Biology');
    expect(component.theme()).toBe('biology');
    expect(fixture.nativeElement.textContent).toContain('Biology');

    httpMock
      .expectOne((req) => req.url.endsWith('/assets/blogs.json'))
      .flush({
        success: true,
        message: 'ok',
        content: [],
        exceptions: []
      });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No articles in this category yet.');
  });
});
