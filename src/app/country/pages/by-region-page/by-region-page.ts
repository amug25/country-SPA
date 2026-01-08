import { Component, inject, resource, signal } from '@angular/core';
import { CountryList } from '../../components/country-list/country-list';
import { Region } from '../../interfaces/region.interface';
import { firstValueFrom } from 'rxjs';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {
  public regions: Region[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic'];

  countryService = inject(CountryService);

  selectedRegion = signal<Region | null>(null);

  countryResource = resource({
    params: () => ({ selectedRegion: this.selectedRegion() }),
    loader: async ({ params }) => {
      if (!params.selectedRegion) return [];

      return await firstValueFrom(this.countryService.searchByRegion(params.selectedRegion));
    },
  });
}
