import { TestBed } from '@angular/core/testing';
import { APP_CONFIG, AppConfig } from './app-config';

describe('AppConfig', () => {
  let config: AppConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: APP_CONFIG, useValue: { apiUrl: 'https://test-api.com' } }],
    });
    config = TestBed.inject(APP_CONFIG);
  });

  it('should be created', () => {
    expect(config).toBeTruthy();
    expect(config.apiUrl).toBe('https://test-api.com');
  });
});
