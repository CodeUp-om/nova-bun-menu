import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Cafe } from '../../models/cafe';

@Component({
  selector: 'app-cafe-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cafe-header.html',
  styleUrl: './cafe-header.css',
})
export class CafeHeader {
  @Input() cafe!: Cafe;
}
