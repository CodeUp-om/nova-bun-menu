import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Cafe } from '../../models/cafe';
import { cafeData } from '../../data/cafe.data';

import { CafeHeader } from '../../components/cafe-header/cafe-header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-cafe-layout',
  standalone: true,
  imports: [RouterOutlet, CafeHeader, Footer],
  templateUrl: './cafe-layout.html',
  styleUrl: './cafe-layout.css',
})
export class CafeLayout {
  cafe: Cafe = cafeData;
}
