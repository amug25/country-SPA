import { Component, signal } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { RESTCountry } from '../../interfaces/rest-countries.interfaces';

@Component({
  selector: 'by-country-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {
  countries = signal<RESTCountry[]>([]);

  onSearch(value: string) {
    console.log({ value });
  }
}
