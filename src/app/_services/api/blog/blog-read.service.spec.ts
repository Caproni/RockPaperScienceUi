import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from 'src/environments/environment';
import { ApiResponse } from 'src/app/_models/common/api-response';
import { Blog } from 'src/app/_models/blog/blog';
import { BlogReadService } from './blog-read.service';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('BlogReadService', () => {
  let service: BlogReadService;
  let httpMock: HttpTestingController;

  const sampleBlog: Blog = {
    title: 'A Blog',
    author: 'Author',
    theme: 'Science',
    sub_theme: null,
    blog_parts: [],
    tags: [],
    references: [],
    blob_url: null,
    id: '1'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
    });
    service = TestBed.inject(BlogReadService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch and cache blogs from the API', () => {
    const response: ApiResponse<Blog[]> = {
      success: true,
      message: 'ok',
      content: [sampleBlog],
      exceptions: []
    };

    service.readBlog().subscribe((blogs) => {
      expect(blogs).toEqual([sampleBlog]);
    });

    const request = httpMock.expectOne(`${environment.apiUrl}/readBlog`);
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(service.getBlog()).toEqual([sampleBlog]);
  });

  it('should return a defensive copy from getBlog()', () => {
    const response: ApiResponse<Blog[]> = {
      success: true,
      message: 'ok',
      content: [sampleBlog],
      exceptions: []
    };

    service.readBlog().subscribe();
    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush(response);

    const blogs = service.getBlog();
    blogs.push(sampleBlog);
    expect(service.getBlog().length).toBe(1);
  });

  it('should propagate HTTP errors and clear cached blogs', () => {
    service.readBlog().subscribe({
      next: () => fail('expected an error'),
      error: (error: unknown) => expect(error).toBeTruthy()
    });

    httpMock
      .expectOne(`${environment.apiUrl}/readBlog`)
      .flush('Server error', { status: 500, statusText: 'Server Error' });

    expect(service.getBlog()).toEqual([]);
  });

  it('should error when the API reports failure', () => {
    service.readBlog().subscribe({
      next: () => fail('expected an error'),
      error: (error: Error) => expect(error.message).toBe('Could not load blogs')
    });

    httpMock.expectOne(`${environment.apiUrl}/readBlog`).flush({
      success: false,
      message: 'Could not load blogs',
      content: null,
      exceptions: []
    });
  });
});
