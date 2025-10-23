import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DemoData } from './demo-data';
import { APP_CONFIG } from './app-config';
import { Logger } from './logger';

describe('DemoData', () => {
  let service: DemoData;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: APP_CONFIG, useValue: { apiUrl: 'https://test-api.com' } }, Logger],
    });
    service = TestBed.inject(DemoData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return local slides', () => {
    const slides = service.localSlides();
    expect(slides).toBeDefined();
    expect(slides.length).toBeGreaterThan(0);
    expect(slides[0].id).toBeDefined();
    expect(slides[0].title).toBeDefined();
    expect(slides[0].content).toBeDefined();
  });
});
