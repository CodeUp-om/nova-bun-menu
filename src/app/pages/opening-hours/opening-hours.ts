import { Component } from '@angular/core';

import { Cafe } from '../../models/cafe';
import { cafeData } from '../../data/cafe.data';

@Component({
  selector: 'app-opening-hours-page',
  standalone: true,
  imports: [],
  templateUrl: './opening-hours.html',
  styleUrl: './opening-hours.css',
})
export class OpeningHoursPage {
  cafe: Cafe = cafeData;
}
