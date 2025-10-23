// src/app/services/demo-data.service.ts
import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { SlideModel } from '../models/slide.model';
import { APP_CONFIG, AppConfig } from './app-config';
import { Logger } from './logger';

@Injectable({ providedIn: 'root' })
export class DemoData {
  constructor(
    private http: HttpClient, // <-- HttpClient inyectado (servicio Angular)
    @Inject(APP_CONFIG) private cfg: AppConfig, // <-- valor inyectado vía InjectionToken
    private logger: Logger // <-- LoggerService inyectado
  ) {}

  fetchSlidesFromApi(): Observable<SlideModel[]> {
    const url = `${this.cfg.apiUrl}/slides`; // usa la config inyectada
    return this.http.get<SlideModel[]>(url).pipe(
      catchError((err) => {
        this.logger.log('fetchSlidesFromApi error, devolviendo slides locales', err);
        return of(this.localSlides());
      })
    );
  }

  localSlides(): SlideModel[] {
    return [
      {
        id: 's1',
        title: '¿Qué es la Inyección de Dependencias?',
        content: `
          <div class="slide-content">
            <h3>🎯 Concepto Fundamental</h3>
            <p><strong>DI (Dependency Injection)</strong> es un patrón de diseño que permite inyectar dependencias en lugar de crearlas directamente.</p>
            <ul>
              <li>✅ Mejora la testabilidad</li>
              <li>✅ Reduce el acoplamiento</li>
              <li>✅ Facilita el mantenimiento</li>
              <li>✅ Permite reutilización de código</li>
            </ul>
          </div>
        `,
      },
      {
        id: 's2',
        title: '@Injectable - El Corazón de DI',
        content: `
          <div class="slide-content">
            <h3>🔧 Decorador @Injectable</h3>
            <p>Marca una clase como <strong>inyectable</strong> en el sistema de DI de Angular.</p>
            <div class="code-example">
              <pre><code>@Injectable({
  providedIn: 'root'  // Singleton global
})
export class MiServicio {
  // lógica del servicio
}</code></pre>
            </div>
            <p><strong>providedIn:</strong> Define el alcance del servicio</p>
          </div>
        `,
      },
      {
        id: 's3',
        title: 'HttpClient - Comunicación HTTP',
        content: `
          <div class="slide-content">
            <h3>🌐 Servicio HTTP de Angular</h3>
            <p>Servicio nativo para realizar peticiones HTTP que devuelve <strong>Observables</strong>.</p>
            <div class="code-example">
              <pre><code>constructor(private http: HttpClient) {}

getData(): Observable&lt;Data[]&gt; {
  return this.http.get&lt;Data[]&gt;('/api/data');
}</code></pre>
            </div>
            <p>✅ Manejo automático de errores</p>
            <p>✅ Interceptores integrados</p>
          </div>
        `,
      },
      {
        id: 's4',
        title: 'Observables - Flujos de Datos',
        content: `
          <div class="slide-content">
            <h3>📡 RxJS Observables</h3>
            <p>Representan <strong>flujos de datos en el tiempo</strong> - fundamentales en Angular.</p>
            <div class="code-example">
              <pre><code>this.dataService.getData()
  .pipe(
    takeUntil(this.destroy$),
    catchError(err => of([]))
  )
  .subscribe(data => {
    this.items = data;
  });</code></pre>
            </div>
            <p>🔄 <strong>Asíncrono:</strong> Manejo elegante de datos</p>
            <p>🛡️ <strong>Operadores:</strong> Transformación y filtrado</p>
          </div>
        `,
      },
      {
        id: 's5',
        title: 'InjectionToken - Configuración Avanzada',
        content: `
          <div class="slide-content">
            <h3>🔑 Tokens de Inyección</h3>
            <p>Permiten inyectar <strong>valores de configuración</strong> y dependencias no-clase.</p>
            <div class="code-example">
              <pre><code>export const API_CONFIG = new InjectionToken&lt;Config&gt;('API_CONFIG');

// En app.config.ts
{ provide: API_CONFIG, useValue: { url: 'https://api.com' } }

// En el servicio
constructor(@Inject(API_CONFIG) private config: Config) {}</code></pre>
            </div>
            <p>🎯 <strong>Flexibilidad:</strong> Configuración dinámica</p>
            <p>🔧 <strong>Tipado:</strong> Seguridad de tipos</p>
          </div>
        `,
      },
      {
        id: 's6',
        title: 'Ventajas de la Inyección de Dependencias',
        content: `
          <div class="slide-content">
            <h3>🚀 Beneficios Clave</h3>
            <div class="benefits-grid">
              <div class="benefit-item">
                <h4>🧪 Testabilidad</h4>
                <p>Fácil mockeo de dependencias para pruebas unitarias</p>
              </div>
              <div class="benefit-item">
                <h4>🔧 Mantenibilidad</h4>
                <p>Código más limpio y fácil de modificar</p>
              </div>
              <div class="benefit-item">
                <h4>♻️ Reutilización</h4>
                <p>Servicios compartidos entre componentes</p>
              </div>
              <div class="benefit-item">
                <h4>🎯 Flexibilidad</h4>
                <p>Fácil intercambio de implementaciones</p>
              </div>
            </div>
          </div>
        `,
      },
      {
        id: 's7',
        title: 'Mejores Prácticas',
        content: `
          <div class="slide-content">
            <h3>⭐ Guías de Implementación</h3>
            <div class="best-practices">
              <div class="practice-item">
                <h4>1️⃣ providedIn: 'root'</h4>
                <p>Para servicios singleton globales</p>
              </div>
              <div class="practice-item">
                <h4>2️⃣ Constructor Injection</h4>
                <p>Inyecta dependencias en el constructor</p>
              </div>
              <div class="practice-item">
                <h4>3️⃣ Interface Segregation</h4>
                <p>Define interfaces claras para tus servicios</p>
              </div>
              <div class="practice-item">
                <h4>4️⃣ Error Handling</h4>
                <p>Maneja errores con catchError y retry</p>
              </div>
            </div>
          </div>
        `,
      },
      {
        id: 's8',
        title: '¡Gracias! 🎉',
        content: `
          <div class="slide-content final-slide">
            <h3>🎓 Resumen de Conceptos</h3>
            <div class="summary-grid">
              <div class="summary-item">
                <h4>@Injectable</h4>
                <p>Marca servicios como inyectables</p>
              </div>
              <div class="summary-item">
                <h4>HttpClient</h4>
                <p>Comunicación HTTP con Observables</p>
              </div>
              <div class="summary-item">
                <h4>InjectionToken</h4>
                <p>Configuración y valores inyectables</p>
              </div>
              <div class="summary-item">
                <h4>DI Benefits</h4>
                <p>Testabilidad y mantenibilidad</p>
              </div>
            </div>
            <div class="final-message">
              <p><strong>¡La inyección de dependencias hace tu código más robusto y mantenible!</strong></p>
            </div>
          </div>
        `,
      },
    ];
  }
}
