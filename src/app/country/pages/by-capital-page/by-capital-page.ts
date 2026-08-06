import { Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { CountryList } from "../../components/country-list/country-list";
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(CountryService);

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = signal(this.queryParam);

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      console.log({ query: params.query })

      if (!params.query.trim()) return of([]);

      this.router.navigate(['country/by-capital'], {
        queryParams: {
          query: params.query,
        }
      })


      return this.countryService.searchBy('capitals', params.query);
    }
  })









  // isLoading = signal(false);
  // isError = signal<string | null>(null);
  // countries = signal<Country[]>([])



  // onSearch(query: string) {
  //   if (this.isLoading()) return;

  //   this.isLoading.set(true);
  //   this.isError.set(null);



  //   this.countryService.searchByCapital(query)
  //     .subscribe({
  //       next: (countries) => {
  //         console.log(countries)
  //         if (countries.length == 0) {
  //           this.countries.set([]);
  //           this.isError.set(`No encontró un país con capital que contiene: ${query}`);
  //           return;
  //         }

  //         this.countries.set(countries)
  //         this.isError.set(null);


  //       },
  //       error: (err) => {
  //         this.isLoading.set(false);
  //         this.countries.set([]);
  //         this.isError.set(`Ha ocurrido un error al consultar la API`)
  //       },

  //     })
  // }
}
