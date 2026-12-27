import { Component } from '@angular/core';

import { Cafe } from '../../models/cafe';
import { cafeData } from '../../data/cafe.data';

@Component({
  selector: 'app-branches-page',
  standalone: true,
  imports: [],
  templateUrl: './branches.html',
  styleUrl: './branches.css',
})
export class BranchesPage {
  cafe: Cafe = cafeData;
}
