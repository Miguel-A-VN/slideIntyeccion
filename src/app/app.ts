import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Slide } from './components/slide/slide';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Slide],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
