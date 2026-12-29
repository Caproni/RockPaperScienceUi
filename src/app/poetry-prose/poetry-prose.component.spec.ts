import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { PoetryProseComponent } from './poetry-prose.component';

describe('PoetryProseComponent', () => {
  let component: PoetryProseComponent;
  let fixture: ComponentFixture<PoetryProseComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoetryProseComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PoetryProseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should create and show the poem with a poetry-prose article list', () => {
    httpMock
      .expectOne((req) => req.url.endsWith('/assets/blogs.json'))
      .flush({
        success: true,
        message: 'ok',
        content: [],
        exceptions: []
      });
    fixture.detectChanges();

    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('As we mean to go on');
    expect(fixture.nativeElement.textContent).toContain('No articles in this category yet.');
  });
});
