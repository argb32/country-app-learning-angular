import { Component, input, output } from '@angular/core';

@Component({
  selector: 'capital-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder = input('Buscar')
  value = output<string>();
}
