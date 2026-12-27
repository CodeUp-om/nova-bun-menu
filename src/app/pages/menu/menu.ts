import { Component } from '@angular/core';

import { Cafe } from '../../models/cafe';
import { Category } from '../../models/category';
import { Product } from '../../models/product';

import { cafeData } from '../../data/cafe.data';
import { categoriesData } from '../../data/categories.data';
import { productsData } from '../../data/products.data';

import { CafeHeader } from '../../components/cafe-header/cafe-header';
import { CategoryFilter } from '../../components/category-filter/category-filter';
import { ProductCard } from '../../components/product-card/product-card';
import { SearchBar } from '../../components/search-bar/search-bar';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CafeHeader, CategoryFilter, ProductCard, SearchBar],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  cafe: Cafe = cafeData;

  categories: Category[] = categoriesData;

  products: Product[] = productsData;

  selectedCategoryId = 'all';

  filteredProducts: Product[] = productsData;

  searchTerm = '';

  onCategorySelected(categoryId: string): void {
    this.selectedCategoryId = categoryId;
    this.filterProducts();
  }

  onSearchChanged(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.filterProducts();
  }

  private filterProducts(): void {
    const search = this.searchTerm.trim().toLowerCase();

    this.filteredProducts = this.products.filter((product) => {
      const matchesCategory =
        this.selectedCategoryId === 'all' || product.categoryId === this.selectedCategoryId;

      const matchesSearch =
        !search ||
        product.nameEn.toLowerCase().includes(search) ||
        product.nameAr.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }
}
