import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DragonBallService } from './dragonball.service';

describe('DragonBallService', () => {
  let service: DragonBallService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), DragonBallService],
    });
    service = TestBed.inject(DragonBallService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch paginated characters', () => {
    service.getCharacters({ page: 1, limit: 12 }).subscribe((res) => {
      expect(res.items.length).toBe(1);
      expect(res.items[0].name).toBe('Goku');
    });

    const req = httpMock.expectOne('https://dragonball-api.com/api/characters?page=1&limit=12');
    expect(req.request.method).toBe('GET');
    req.flush({
      items: [
        {
          id: 1,
          name: 'Goku',
          ki: '60.000.000',
          maxKi: '90 Septillion',
          race: 'Saiyan',
          gender: 'Male',
          description: 'Protagonista',
          image: 'https://dragonball-api.com/characters/goku_normal.webp',
          affiliation: 'Z Fighter',
          deletedAt: null,
        },
      ],
      meta: {
        totalItems: 58,
        itemCount: 1,
        itemsPerPage: 12,
        totalPages: 5,
        currentPage: 1,
      },
      links: { first: '', previous: '', next: '', last: '' },
    });
  });

  it('should normalize array responses when filtering characters', () => {
    service.getCharacters({ name: 'Goku' }).subscribe((res) => {
      expect(res.items.length).toBe(1);
      expect(res.meta.totalItems).toBe(1);
    });

    const req = httpMock.expectOne('https://dragonball-api.com/api/characters?name=Goku');
    expect(req.request.method).toBe('GET');
    req.flush([
      {
        id: 1,
        name: 'Goku',
        ki: '60.000.000',
        maxKi: '90 Septillion',
        race: 'Saiyan',
        gender: 'Male',
        description: 'Protagonista',
        image: 'https://dragonball-api.com/characters/goku_normal.webp',
        affiliation: 'Z Fighter',
        deletedAt: null,
      },
    ]);
  });
});
