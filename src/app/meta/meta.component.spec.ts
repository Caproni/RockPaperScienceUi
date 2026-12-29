import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { environment } from 'src/environments/environment';
import { MetaComponent } from './meta.component';

describe('MetaComponent', () => {
  let component: MetaComponent;
  let fixture: ComponentFixture<MetaComponent>;
  let httpMock: HttpTestingController;

  const sampleBlogs = [
    {
      title: 'One',
      author: 'A',
      theme: 'Science',
      sub_theme: null,
      blog_parts: [],
      tags: ['physics'],
      references: [],
      blob_url: null,
      id: '1'
    },
    {
      title: 'Two',
      author: 'A',
      theme: 'Climate',
      sub_theme: null,
      blog_parts: [],
      tags: [],
      references: [],
      blob_url: null,
      id: '2'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetaComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MetaComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  function flushBlogs(content: typeof sampleBlogs): void {
    fixture.detectChanges();
    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: true,
      message: 'ok',
      content,
      exceptions: []
    });
    fixture.detectChanges();
  }

  it('should create', () => {
    flushBlogs([]);
    expect(component).toBeTruthy();
  });

  it('should display the blog cards and count', () => {
    flushBlogs(sampleBlogs);

    expect(component.loadedBlogs()).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain('Number of blogs: 2');
    expect(fixture.nativeElement.textContent).toContain('One');
    expect(fixture.nativeElement.textContent).toContain('Two');
    expect(fixture.nativeElement.querySelectorAll('article.card').length).toBe(2);
  });

  it('should filter blogs by theme', () => {
    flushBlogs(sampleBlogs);

    component.selectedTheme.set('Climate');
    fixture.detectChanges();

    expect(component.filteredBlogs().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Two');
    expect(fixture.nativeElement.textContent).not.toContain('One');
  });

  it('should show an empty state when there are no blogs', () => {
    flushBlogs([]);
    expect(fixture.nativeElement.textContent).toContain('No blog posts available yet.');
  });

  it('should show an error message when the API request fails', () => {
    fixture.detectChanges();
    httpMock
      .expectOne(`${environment.apiUrl}/readBlog`)
      .flush('Server error', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();

    expect(component.loadedBlogs()).toBeFalse();
    expect(component.errorMessage()).toBe('Unable to load blog posts.');
    expect(fixture.nativeElement.textContent).toContain('Unable to load blog posts.');
  });
});
