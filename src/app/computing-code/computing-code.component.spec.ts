import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { ComputingCodeComponent } from './computing-code.component';

describe('ComputingCodeComponent', () => {
  let component: ComputingCodeComponent;
  let fixture: ComponentFixture<ComputingCodeComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComputingCodeComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ComputingCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should create and show computing-and-code articles', () => {
    httpMock
      .expectOne((req) => req.url.endsWith('/assets/blogs.json'))
      .flush({
        success: true,
        message: 'ok',
        content: [
          {
            title: 'Therac-25',
            author: 'A',
            theme: 'computing-and-code',
            sub_theme: null,
            blog_parts: [],
            tags: [],
            references: [],
            blob_url: null,
            id: '1'
          },
          {
            title: 'CRISPR',
            author: 'A',
            theme: 'biology',
            sub_theme: null,
            blog_parts: [],
            tags: [],
            references: [],
            blob_url: null,
            id: '2'
          }
        ],
        exceptions: []
      });
    fixture.detectChanges();

    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Therac-25');
    expect(fixture.nativeElement.textContent).not.toContain('CRISPR');
  });
});
