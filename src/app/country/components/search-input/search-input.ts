import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'capital-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder = input('Buscar')
  debounceTime = input<number>(200);
  initialValue = input<string>();

  value = output<string>();

  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');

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
