export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  images: string[];
};

export type CartItem = Product & {
  quantity: number;
};
