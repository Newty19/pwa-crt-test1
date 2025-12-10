import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    standalone: true,
    template: `
    <main class="box">
      <h1>✅ PWA Offline Test</h1>

      <p>
        Estado: {{ online ? '🟢 Online' : '🔴 Offline' }}
      </p>

      <button (click)="increment()">
  Clicks: {{ count }}
</button>


      <p>Apaga internet y recarga</p>
    </main>
  `,
    styles: [`
    .box {
      height: 100vh;
      font-family: system-ui;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
    button {
      margin-top: 1rem;
      padding: .5rem 1rem;
      font-size: 1rem;
    }
  `]
})
export class AppComponent {
    count = 0;
    online = navigator.onLine;
    increment() {
        this.count++;
    }
    constructor() {
        window.addEventListener('online', () => this.online = true);
        window.addEventListener('offline', () => this.online = false);
    }
}
