import { Component, OnDestroy, OnInit } from '@angular/core';
import { SlideModel } from '../../models/slide.model' ;
import { Subject, takeUntil } from 'rxjs';
import { DemoData } from '../../services/demo-data';
import { Logger } from '../../services/logger';
import { SlideItem } from '../slide-item/slide-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slide',
  standalone: true,
  imports: [CommonModule, SlideItem],
  templateUrl: './slide.html',
  styleUrl: './slide.css',
})
export class Slide implements OnInit, OnDestroy {
  slides: SlideModel[] = [];
  index = 0;
  private destroy$ = new Subject<void>();

  constructor(
    private data: DemoData,   // <- DemoDataService inyectado
    private logger: Logger    // <- LoggerService inyectado
  ) {}

  ngOnInit(): void {
    // fetchSlidesFromApi devuelve Observable<Slide[]>
    this.data.fetchSlidesFromApi()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: s => {
          this.slides = s;
          this.logger.log('Slides cargados', s.length);
        },
        error: err => this.logger.log('Error al cargar slides', err)
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  next() { if (this.index < this.slides.length - 1) this.index++; }
  prev() { if (this.index > 0) this.index--; }
  go(i: number) { if (i >= 0 && i < this.slides.length) this.index = i; }
}
