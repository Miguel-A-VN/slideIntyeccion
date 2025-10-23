import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SlideItem } from './slide-item';
import { SlideModel } from '../../models/slide.model';

describe('SlideItem', () => {
  let component: SlideItem;
  let fixture: ComponentFixture<SlideItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideItem],
    }).compileComponents();

    fixture = TestBed.createComponent(SlideItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display slide content', () => {
    const testSlide: SlideModel = {
      id: 'test-1',
      title: 'Test Slide',
      content: '<p>Test content</p>',
    };

    component.slide = testSlide;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h2').textContent).toContain('Test Slide');
    expect(compiled.querySelector('.content').innerHTML).toContain('<p>Test content</p>');
  });
});
