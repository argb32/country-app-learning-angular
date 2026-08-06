import { Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryList } from "../../components/country-list/country-list";
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { Region } from '../../interface/region.interface';
import { ActivatedRoute, Router } from '@angular/router';




function validateQueryParam(queryParam: string): Region {
  const validRegions: Record<string, Region> = {
    africa: 'Africa',
    america: 'Americas',
    asia: 'Asia',
    europe: 'Europe',
    oceania: 'Oceania',
    antartic: 'Antarctic',
  }

  return validRegions[queryParam] ?? 'Europe';
}


@Component({
  selector: 'app-by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})

export class ByRegionPage {

  countryService = inject(CountryService);

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = (this.activatedRoute.snapshot.queryParamMap.get('region') ?? '');
  selectedRegion = linkedSignal<Region>(() => validateQueryParam(this.queryParam));

  countryResource = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {

      if (!params.region) return of([]);

      this.router.navigate(['country/by-region'], {
        queryParams: {
          region: params.region,
        }
      })
      return this.countryService.searchByRegion(params.region);
    }
  })
}
