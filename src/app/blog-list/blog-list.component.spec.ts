import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { environment } from 'src/environments/environment';
import { BlogListComponent } from './blog-list.component';

describe('BlogListComponent', () => {
  let fixture: ComponentFixture<BlogListComponent>;
  let component: BlogListComponent;
  let httpMock: HttpTestingController;

  const articles = [
    {
      title: 'CRISPR',
      author: 'A',
      theme: 'biology',
      sub_theme: 'bioethics',
      blog_parts: [],
      tags: [],
      references: [],
      blob_url: null,
      id: '1'
    },
    {
      title: 'Tacoma',
      author: 'A',
      theme: 'physics',
      sub_theme: 'dynamics',
      blog_parts: [],
      tags: [],
      references: [],
      blob_url: null,
      id: '2'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogListComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(BlogListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should show only articles matching its theme input', () => {
    fixture.componentRef.setInput('theme', 'biology');
    fixture.detectChanges();

    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: true,
      message: 'ok',
      content: articles,
      exceptions: []
    });
    fixture.detectChanges();

    expect(component.filteredBlogs().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('CRISPR');
    expect(fixture.nativeElement.textContent).not.toContain('Tacoma');
    expect(fixture.nativeElement.textContent).toContain('Number of articles: 1');
  });

  it('should show an empty state for a theme with no articles', () => {
    fixture.componentRef.setInput('theme', 'poetry-prose');
    fixture.detectChanges();

    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: true,
      message: 'ok',
      content: articles,
      exceptions: []
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No articles in this category yet.');
  });
});
