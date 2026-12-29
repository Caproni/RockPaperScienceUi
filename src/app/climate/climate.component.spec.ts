import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { ClimateComponent } from './climate.component';

describe('ClimateComponent', () => {
  let component: ClimateComponent;
  let fixture: ComponentFixture<ClimateComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClimateComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ClimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should create and show climate articles', () => {
    httpMock
      .expectOne((req) => req.url.endsWith('/assets/blogs.json'))
      .flush({
        success: true,
        message: 'ok',
        content: [
          {
            title: 'Greenhouse',
            author: 'A',
            theme: 'climate',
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
    expect(fixture.nativeElement.textContent).toContain('Greenhouse');
    expect(fixture.nativeElement.textContent).not.toContain('CRISPR');
  });
});
