import { Component, inject, signal } from '@angular/core';
import { CountryList } from '../../components/country-list/country-list';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryService } from '../../services/country';

@Component({
  selector: 'by-capital-page',
  imports: [CountryList, SearchInput],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {
  countryService = inject(CountryService);

  onSearch(query: string) {
    this.countryService.searchByCapital(query).subscribe((resp) => {
      console.log(resp);
    });
  }
}
