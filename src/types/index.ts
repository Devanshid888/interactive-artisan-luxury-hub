export type Category = 'Clothing' | 'Furniture' | 'Art' | 'Jewelry' | 'Home Decor';

export type AppView = 'welcome' | 'questionnaire' | 'gallery' | 'recommendations';

export interface Product {
  id: string;
  title: string;
  category: Category;
  subCategory: string;
  style: string;
  region: string;
  price: number;
  description: string;
  image: string;
  tags: string[];
}

export interface CategoryOption {
  id: Category;
  label: string;
  icon: string;
  description: string;
  gradient: string;
}

export interface LikedProduct extends Product {
  likedAt: number;
}
