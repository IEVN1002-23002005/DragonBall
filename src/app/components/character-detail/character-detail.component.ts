import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Character, Transformation } from '../../models/dragonball.models';
import { DragonBallService } from '../../services/dragonball.service';
import { PwaService } from '../../services/pwa.service';

@Component({
  selector: 'app-character-detail',
  imports: [RouterLink],
  templateUrl: './character-detail.component.html',
  styleUrl: './character-detail.component.scss',
})
export class CharacterDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(DragonBallService);
  private readonly destroyRef = inject(DestroyRef);
  readonly pwa = inject(PwaService);

  readonly character = signal<Character | null>(null);
  readonly selectedTransformation = signal<Transformation | null>(null);
  readonly loading = signal<boolean>(true);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));
      if (!Number.isFinite(id) || id <= 0) {
        this.loading.set(false);
        this.errorMessage.set('Identificador de personaje inválido.');
        return;
      }
      this.loadCharacter(id);
    });
  }

  loadCharacter(id: number): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.selectedTransformation.set(null);

    this.api
      .getCharacterById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.character.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          if (!this.pwa.isOnline()) {
            this.errorMessage.set(
              'Este personaje no fue visitado previamente y no está disponible sin conexión.',
            );
          } else {
            this.errorMessage.set('No se pudo cargar la información del personaje.');
          }
        },
      });
  }

  selectForm(transformation: Transformation | null): void {
    this.selectedTransformation.set(transformation);
  }

  displayedImage(): string {
    const active = this.selectedTransformation();
    if (active?.image) {
      return active.image;
    }
    return this.character()?.image ?? '';
  }

  displayedName(): string {
    const active = this.selectedTransformation();
    if (active) {
      return active.name;
    }
    return this.character()?.name ?? '';
  }

  displayedKi(): string {
    const active = this.selectedTransformation();
    if (active) {
      return active.ki;
    }
    return this.character()?.ki ?? '';
  }
}
