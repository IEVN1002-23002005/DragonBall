import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Character, PaginationMeta } from '../../models/dragonball.models';
import { DragonBallService } from '../../services/dragonball.service';
import { PwaService } from '../../services/pwa.service';

@Component({
  selector: 'app-character-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.scss',
})
export class CharacterListComponent implements OnInit {
  private readonly api = inject(DragonBallService);
  private readonly destroyRef = inject(DestroyRef);
  readonly pwa = inject(PwaService);

  readonly characters = signal<Character[]>([]);
  readonly meta = signal<PaginationMeta | null>(null);
  readonly loading = signal<boolean>(true);
  readonly errorMessage = signal<string | null>(null);

  searchName = '';
  selectedRace = '';
  selectedGender = '';
  selectedAffiliation = '';
  currentPage = 1;
  readonly pageSize = 12;

  readonly races = [
    'Saiyan',
    'Human',
    'Namekian',
    'Frieza Race',
    'Android',
    'Majin',
    'God',
    'Angel',
    'Jiren Race',
    'Nucleico',
    'Nucleico benigno',
    'Unknown',
  ];

  readonly genders = ['Male', 'Female', 'Unknown'];

  readonly affiliations = [
    'Z Fighter',
    'Army of Frieza',
    'Freelancer',
    'Red Ribbon Army',
    'Namekian Warrior',
    'Pride Troopers',
    'Assistant of Beerus',
    'Assistant of Vermoud',
    'Villain',
    'Other',
  ];

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.api
      .getCharacters({
        name: this.searchName,
        race: this.selectedRace,
        gender: this.selectedGender,
        affiliation: this.selectedAffiliation,
        page: this.currentPage,
        limit: this.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.characters.set(response.items ?? []);
          this.meta.set(response.meta ?? null);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          if (!this.pwa.isOnline()) {
            this.errorMessage.set(
              'Sin conexión a Internet y esta consulta aún no está guardada en la caché del Service Worker.',
            );
          } else {
            this.errorMessage.set(
              'No fue posible obtener los personajes desde la API de Dragon Ball. Intenta nuevamente.',
            );
          }
        },
      });
  }

  readonly quickRaces = ['', 'Saiyan', 'Human', 'Namekian', 'Frieza Race', 'Android'];

  setQuickRace(race: string): void {
    this.selectedRace = race;
    this.applyFilters();
  }

  applyFilters(): void {
    this.currentPage = 1;
    this.loadCharacters();
  }

  clearFilters(): void {
    this.searchName = '';
    this.selectedRace = '';
    this.selectedGender = '';
    this.selectedAffiliation = '';
    this.currentPage = 1;
    this.loadCharacters();
  }

  hasActiveFilters(): boolean {
    return Boolean(
      this.searchName.trim() ||
        this.selectedRace ||
        this.selectedGender ||
        this.selectedAffiliation,
    );
  }

  goToPage(page: number): void {
    const total = this.meta()?.totalPages ?? 1;
    if (page < 1 || page > total || page === this.currentPage) {
      return;
    }
    this.currentPage = page;
    this.loadCharacters();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
