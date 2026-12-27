import { Component } from '@angular/core';

import { Cafe } from '../../models/cafe';
import { cafeData } from '../../data/cafe.data';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactPage {
  cafe: Cafe = cafeData;
}
