import { Routes } from '@angular/router';
import { CharacterDetailComponent } from './components/character-detail/character-detail.component';
import { CharacterListComponent } from './components/character-list/character-list.component';
import { PlanetListComponent } from './components/planet-list/planet-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'personajes', pathMatch: 'full' },
  { path: 'personajes', component: CharacterListComponent, title: 'Personajes | DragonBall PWA' },
  {
    path: 'personajes/:id',
    component: CharacterDetailComponent,
    title: 'Detalle de Personaje | DragonBall PWA',
  },
  { path: 'planetas', component: PlanetListComponent, title: 'Planetas | DragonBall PWA' },
  { path: '**', redirectTo: 'personajes' },
];
