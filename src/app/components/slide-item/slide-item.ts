import { Component, Input } from '@angular/core';
import { SlideModel } from '../../models/slide.model';

@Component({
  selector: 'app-slide-item',
  standalone: true,
  imports: [],
  templateUrl: './slide-item.html',
  styleUrl: './slide-item.css',
})
export class SlideItem {
  @Input() slide!: SlideModel;
}
