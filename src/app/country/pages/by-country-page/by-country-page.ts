import { Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {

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

      this.router.navigate(['country/by-country'], {
        queryParams: {
          query: params.query,
        }
      })

      return this.countryService.searchBy('name', params.query);
    }
  })
}



//   countryResource = resource({
//     params: () => ({ query: this.query() }),
//     loader: async ({ params }) => {

//       if (!params.query.trim()) return [];


//       return await firstValueFrom(
//         this.countryService.searchBy('name', params.query)
//       );
//     }
//   })
// }
