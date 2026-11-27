import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Planet } from '../../models/dragonball.models';
import { DragonBallService } from '../../services/dragonball.service';
import { PwaService } from '../../services/pwa.service';

@Component({
  selector: 'app-planet-list',
  imports: [RouterLink],
  templateUrl: './planet-list.component.html',
  styleUrl: './planet-list.component.scss',
})
export class PlanetListComponent implements OnInit {
  private readonly api = inject(DragonBallService);
  private readonly destroyRef = inject(DestroyRef);
  readonly pwa = inject(PwaService);

  readonly planets = signal<Planet[]>([]);
  readonly selectedPlanet = signal<Planet | null>(null);
  readonly loading = signal<boolean>(true);
  readonly detailLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadPlanets();
  }

  loadPlanets(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.api
      .getPlanets(1, 30)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.planets.set(response.items ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.errorMessage.set(
            this.pwa.isOnline()
              ? 'No se pudieron cargar los planetas desde la API.'
              : 'Sin conexión y el catálogo de planetas no se ha guardado aún en caché.',
          );
        },
      });
  }

  inspectPlanet(planet: Planet): void {
    this.selectedPlanet.set(planet);
    this.detailLoading.set(true);

    this.api
      .getPlanetById(planet.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (fullPlanet) => {
          this.selectedPlanet.set(fullPlanet);
          this.detailLoading.set(false);
        },
        error: () => {
          this.detailLoading.set(false);
        },
      });
  }

  closePlanetModal(): void {
    this.selectedPlanet.set(null);
  }
}
