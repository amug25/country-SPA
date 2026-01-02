import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ByCapitalPage } from '../../pages/by-capital-page/by-capital-page';
import { TopMenu } from '../../components/top-menu/top-menu';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet, TopMenu],
  templateUrl: './CountryLayout.html',
})
export class CountryLayout {}
