
export interface Product {
  id: number;
  title: string;
  slug: string;
  sku: string;
  description: string | null;
  price: number;
  stock: number;
  image: string | null;
  is_active: boolean;
  created_by: number | null;
  updated_by: number | null;
  deleted_by?: number | null;
  created_at?: string;
  updated_at?: string;
}

export interface ProductRequest {
  title: string;
  sku: string;
  description: string;
  price: number;
  stock: number;
  image?: string | null;
  is_active: boolean;
}

export interface ProductApiResponse {
  success: boolean;
  message: string;
  data: Product;
}

export interface ProductsApiResponse {
  success: boolean;
  data: Product[];
}
