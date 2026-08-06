import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'capital-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder = input('Buscar')
  value = output<string>();

  inputValue = signal<string>('');
  debounceTime = input<number>(500);

  debounceEffect = effect((onCleanup) => {
    //con esta linea, cada vez que cambie inputvalue() se lanza el efecto.
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.value.emit(value)
    }, this.debounceTime())


    onCleanup(() => {
      clearTimeout(timeout);
    })
  })
}
