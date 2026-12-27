import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Category } from '../../models/category';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [],
  templateUrl: './category-filter.html',
  styleUrl: './category-filter.css',
})
export class CategoryFilter {
  @Input({ required: true }) categories: Category[] = [];

  @Input() selectedCategoryId: string = 'all';

  @Output() categorySelected = new EventEmitter<string>();

  selectCategory(categoryId: string): void {
    this.categorySelected.emit(categoryId);
  }
}
