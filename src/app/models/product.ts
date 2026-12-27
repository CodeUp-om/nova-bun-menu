export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  categoryId: string;
  price?: number;
  hotPrice?: number | null;
  coldPrice?: number | null;
  image: string;
  description: string;
  ingredients: string[];
}
