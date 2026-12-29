import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from 'src/environments/environment';
import { BlogUpdateService } from './blog-update.service';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('BlogUpdateService', () => {
  let service: BlogUpdateService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
    });
    service = TestBed.inject(BlogUpdateService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should PATCH the supplied fields to the updateBlog endpoint', () => {
    const patch = { title: 'Updated Title' };

    service.updateBlog('blog-1', patch).subscribe();

    const request = httpMock.expectOne(`${environment.apiUrl}/updateBlog?blog_id=blog-1`);
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual(patch);
    request.flush({ success: true, message: 'ok', content: null, exceptions: [] });
  });
});
