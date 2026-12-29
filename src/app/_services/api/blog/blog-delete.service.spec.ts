import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from 'src/environments/environment';
import { BlogDeleteService } from './blog-delete.service';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('BlogDeleteService', () => {
  let service: BlogDeleteService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
    });
    service = TestBed.inject(BlogDeleteService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should DELETE the blog via the deleteBlog endpoint', () => {
    service.deleteBlog('blog-1').subscribe();

    const request = httpMock.expectOne(`${environment.apiUrl}/deleteBlog?blog_id=blog-1`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ success: true, message: 'ok', content: null, exceptions: [] });
  });
});
