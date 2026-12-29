import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { environment } from 'src/environments/environment';
import { BlogDetailComponent } from './blog-detail.component';

describe('BlogDetailComponent', () => {
  let component: BlogDetailComponent;
  let fixture: ComponentFixture<BlogDetailComponent>;
  let httpMock: HttpTestingController;

  const article = {
    title: 'Sample Article',
    author: 'Author',
    theme: 'Science',
    sub_theme: null,
    blog_parts: [{ text: 'Article body', blob_url: null, image_caption: null }],
    tags: ['science'],
    references: ['Reference A'],
    blob_url: null,
    id: '1'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogDetailComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: '1' })) } }
      ]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(BlogDetailComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should render the requested article', () => {
    fixture.detectChanges();
    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: true,
      message: 'ok',
      content: [article],
      exceptions: []
    });
    fixture.detectChanges();

    expect(component.blog()?.title).toBe('Sample Article');
    expect(fixture.nativeElement.textContent).toContain('Article body');
    expect(fixture.nativeElement.textContent).toContain('Reference A');
  });

  it('should show a not-found message for an unknown id', () => {
    fixture.detectChanges();
    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: true,
      message: 'ok',
      content: [],
      exceptions: []
    });
    fixture.detectChanges();

    expect(component.blog()).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Article not found');
  });
});
