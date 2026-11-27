import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PwaService } from './services/pwa.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly pwa = inject(PwaService);
  readonly installHint = signal<string | null>(null);

  async installApp(): Promise<void> {
    const outcome = await this.pwa.promptInstall();
    if (outcome === 'unavailable') {
      this.installHint.set(
        'Usa el menú del navegador ("Instalar DragonBall" o "Añadir a pantalla de inicio") si ya está disponible.',
      );
      setTimeout(() => this.installHint.set(null), 5000);
    }
  }
}
