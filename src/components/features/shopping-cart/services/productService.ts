import api from "./api";
import type { Product } from "../types/product.types";

type ProductRespose = {
  products: Product[];
};

export async function getProduct(): Promise<Product[]> {
  const response = await api.get<ProductRespose>(
    "/products/category/mobile-accessories",
  );
  return response.data.products;
}
