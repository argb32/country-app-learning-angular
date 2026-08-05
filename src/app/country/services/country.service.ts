import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RESTCountryResponse } from '../interface/rest-countries';
import { catchError, map, Observable, throwError } from 'rxjs';
import { mapRestCountryToCountryArray } from '../mappers/country.mapper';
import { Country } from '../interface/country.interface';

const API_URL = 'https://api.restcountries.com/countries/v5';
const TOKEN = 'rc_live_fd1ee26edb0e4998aa6f4557a24de266';


@Service()
export class CountryService {

  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLocaleLowerCase();

    return this
      .http.get<RESTCountryResponse>(
        `${API_URL}/capitals?q=${query}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })
      .pipe(
        map(response => mapRestCountryToCountryArray(response.data.objects)),
        catchError(error => {
          console.log('Error fetching', error);
          return throwError(() => new Error('No se pudo obtener paises'))
        })
      );
  }

}
