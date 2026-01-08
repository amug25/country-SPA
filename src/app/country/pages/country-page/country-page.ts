import { Component, inject, resource } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { firstValueFrom } from 'rxjs';
import { NotFound } from '../../../shared/pages/not-found/not-found';
import { CountryInformation } from './country-information/country-information';

@Component({
  selector: 'country-page',
  imports: [NotFound, CountryInformation],
  templateUrl: './country-page.html',
})
export class CountryPage {
  countryCode = inject(ActivatedRoute).snapshot.params['code']; //Esto guarda la información de la ruta activa, en concreto el parámetro "code". Porque en nuestra ruta definimos a esa parte de las siglas como code
  countryService = inject(CountryService);

  countryResource = resource({
    params: () => ({ code: this.countryCode }),
    loader: async ({ params }) => {
      // Si el servicio devuelve Observable<Country>, conviértelo a Promise<Country>
      return await firstValueFrom(this.countryService.searchByAlphaCode(params.code));
    },
  });
}
