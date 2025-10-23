import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Slide } from './slide';
import { DemoData } from '../../services/demo-data';
import { Logger } from '../../services/logger';
import { APP_CONFIG } from '../../services/app-config';

describe('Slide', () => {
  let component: Slide;
  let fixture: ComponentFixture<Slide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide, HttpClientTestingModule],
      providers: [
        { provide: APP_CONFIG, useValue: { apiUrl: 'https://test-api.com' } },
        DemoData,
        Logger,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial index of 0', () => {
    expect(component.index).toBe(0);
  });

  it('should navigate to next slide', () => {
    component.slides = [
      { id: '1', title: 'Test', content: 'Content' },
      { id: '2', title: 'Test2', content: 'Content2' },
    ];
    component.next();
    expect(component.index).toBe(1);
  });

  it('should navigate to previous slide', () => {
    component.slides = [
      { id: '1', title: 'Test', content: 'Content' },
      { id: '2', title: 'Test2', content: 'Content2' },
    ];
    component.index = 1;
    component.prev();
    expect(component.index).toBe(0);
  });
});
