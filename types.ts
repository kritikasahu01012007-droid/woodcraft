export interface Product {
  id: string | number;
  name: string;
  category?: string;
  image: string;
  price: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  image: string;
  description: string;
}