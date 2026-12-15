export type Shipping = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export type Payment = "card" | "wallet";

export type CheckoutItem = {
  productId: number;
  quantity: number;
};

export type Checkout = {
  userId: number;
  shipping: Shipping;
  payment: Payment;
  checkoutItem: CheckoutItem[];
  totalAmount: number;
};

export type ShippingErrors = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
};

export type PaymentErrors = string;
