import { Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryService } from '../../services/country.service';
import { firstValueFrom } from 'rxjs';
import { CountryList } from "../../components/country-list/country-list";

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(CountryService);
  query = signal('');

  countryResource = resource({
    params: () => ({ query: this.query() }),
    loader: async ({ params }) => {

      if (!params.query.trim()) return [];

      return await firstValueFrom(
        this.countryService.searchBy('capitals', params.query)
      );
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
