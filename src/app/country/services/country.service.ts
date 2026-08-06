import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RESTCountryResponse } from '../interface/rest-countries';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { mapRestCountryToCountryArray } from '../mappers/country.mapper';
import { Country } from '../interface/country.interface';
import { Region } from '../interface/region.interface';

const API_URL = 'https://api.restcountries.com/countries/v5';
const TOKEN = 'rc_live_fd1ee26edb0e4998aa6f4557a24de266';


@Service()
export class CountryService {

  private http = inject(HttpClient);

  private queryCacheCountryAndCapital = new Map<string, Country[]>;
  private queryCacheRegion = new Map<string, Country[]>;

  searchBy(searchBy: string, query: string): Observable<Country[]> {
    query = query.toLocaleLowerCase();

    if (this.queryCacheCountryAndCapital.has(searchBy + query)) {
      return of(this.queryCacheCountryAndCapital.get(searchBy + query) ?? []);
    }

    console.log(`llegando al servidor por ${searchBy} + ${query}`)

    return this
      .http.get<RESTCountryResponse>(
        `${API_URL}/${searchBy}?q=${query}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })
      .pipe(
        map(response => mapRestCountryToCountryArray(response.data.objects)),
        tap(countries => this.queryCacheCountryAndCapital.set(searchBy + query, countries)),
        catchError(error => {
          console.log('Error fetching', error);
          return throwError(() => new Error('No se pudo obtener paises'))
        })
      );
  }


  searchByCode(code: string) {
    return this
      .http.get<RESTCountryResponse>(
        `${API_URL}/code?q=${code}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })
      .pipe(
        map(response => mapRestCountryToCountryArray(response.data.objects)),
        map(countries => countries.at(0)),
        catchError(error => {
          console.log('Error fetching', error);
          return throwError(() => new Error(`No se pudo obtener paises con el código ${code}`))
        })
      );
  }

  searchByRegion(region: Region) {

    if (this.queryCacheRegion.has(region)) {
      return of(this.queryCacheRegion.get(region) ?? []);
    }

    return this
      .http.get<RESTCountryResponse>(
        `${API_URL}?region=${region}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })
      .pipe(
        map(response => mapRestCountryToCountryArray(response.data.objects)),
        tap(countries => this.queryCacheRegion.set(region, countries)),
        catchError(error => {
          console.log('Error fetching', error);
          return throwError(() => new Error(`No se pudo obtener paises con la región ${region}`))
        })
      );
  }


  // searchByCountry(query: string): Observable<Country[]> {
  //   query = query.toLocaleLowerCase();

  //   return this
  //     .http.get<RESTCountryResponse>(
  //       `${API_URL}/name?q=${query}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${TOKEN}`
  //         }
  //       })
  //     .pipe(
  //       map(response => mapRestCountryToCountryArray(response.data.objects)),
  //       catchError(error => {
  //         console.log('Error fetching', error);
  //         return throwError(() => new Error('No se pudo obtener paises'))
  //       })
  //     );
  // }

}
