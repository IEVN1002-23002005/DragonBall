import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import {
  Character,
  CharacterFilter,
  PaginatedResponse,
  Planet,
} from '../models/dragonball.models';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dragonball-api.com/api';

  getCharacters(filters: CharacterFilter = {}): Observable<PaginatedResponse<Character>> {
    let params = new HttpParams();
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 12;

    const hasSearchFilters = Boolean(
      filters.name?.trim() ||
        filters.race?.trim() ||
        filters.gender?.trim() ||
        filters.affiliation?.trim(),
    );

    if (!hasSearchFilters) {
      params = params.set('page', page.toString()).set('limit', limit.toString());
    }
    if (filters.name?.trim()) {
      params = params.set('name', filters.name.trim());
    }
    if (filters.race?.trim()) {
      params = params.set('race', filters.race.trim());
    }
    if (filters.gender?.trim()) {
      params = params.set('gender', filters.gender.trim());
    }
    if (filters.affiliation?.trim()) {
      params = params.set('affiliation', filters.affiliation.trim());
    }

    return this.http
      .get<PaginatedResponse<Character> | Character[]>(`${this.baseUrl}/characters`, { params })
      .pipe(
        map((response) => {
          if (Array.isArray(response)) {
            return {
              items: response,
              meta: {
                totalItems: response.length,
                itemCount: response.length,
                itemsPerPage: response.length || limit,
                totalPages: 1,
                currentPage: 1,
              },
              links: {
                first: '',
                previous: '',
                next: '',
                last: '',
              },
            };
          }
          return response;
        }),
      );
  }

  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.baseUrl}/characters/${id}`);
  }

  getPlanets(page = 1, limit = 20): Observable<PaginatedResponse<Planet>> {
    const params = new HttpParams().set('page', page.toString()).set('limit', limit.toString());
    return this.http.get<PaginatedResponse<Planet>>(`${this.baseUrl}/planets`, { params });
  }

  getPlanetById(id: number): Observable<Planet> {
    return this.http.get<Planet>(`${this.baseUrl}/planets/${id}`);
  }
}
