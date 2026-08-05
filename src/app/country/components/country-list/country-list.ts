import { Component, input } from '@angular/core';
import { Country, RESTCountryResponse } from '../../interface/rest-countries';

@Component({
  selector: 'app-country-list',
  imports: [],
  templateUrl: './country-list.html',
})
export class CountryList {

  countries = input.required<Country[]>()

}
