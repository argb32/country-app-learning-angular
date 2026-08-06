import { Component, computed, input } from '@angular/core';
import { Country } from '../../../interface/country.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'county-information-page',
  imports: [DecimalPipe],
  templateUrl: './county-information-page.html',
})
export class CountyInformationPage {

  country = input.required<Country>();

  currentYear = computed(() => {
    return new Date().getFullYear();
  })

}
