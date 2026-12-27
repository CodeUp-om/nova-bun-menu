import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Cafe } from '../../models/cafe';

@Component({
  selector: 'app-cafe-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  @Input({ required: true }) cafe!: Cafe;

  currentYear = new Date().getFullYear();
}
