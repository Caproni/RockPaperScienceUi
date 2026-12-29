import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from 'src/environments/environment';
import { Blog } from 'src/app/_models/blog/blog';
import { BlogCreateService } from './blog-create.service';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('BlogCreateService', () => {
  let service: BlogCreateService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
    });
    service = TestBed.inject(BlogCreateService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should POST the blog to the createBlog endpoint', () => {
    const blog: Blog = {
      title: 'New Blog',
      author: 'Author',
      theme: 'Science',
      sub_theme: null,
      blog_parts: [],
      tags: [],
      references: [],
      blob_url: null,
      id: null
    };

    service.createBlog(blog).subscribe();

    const request = httpMock.expectOne(`${environment.apiUrl}/createBlog`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(blog);
    request.flush({ success: true, message: 'ok', content: null, exceptions: [] });
  });
});
