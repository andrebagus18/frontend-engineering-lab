import { useEffect, useState } from "react";
import type { CartItem, Product } from "../types/product.types";

export function useCarts() {
  const [carts, setCarts] = useState<CartItem[]>(() => {
    const savedCarts = sessionStorage.getItem("carts");
    return savedCarts ? JSON.parse(savedCarts) : [];
  });
  useEffect(() => {
    sessionStorage.setItem("carts", JSON.stringify(carts));
  }, [carts]);

  const addToCart = (product: Product): void => {
    const productCart = carts.find((item) => item.id === product.id);
    if (productCart) {
      setCarts((prev) => {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      });
    } else {
      return setCarts((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const increase = (product: Product): void => {
    setCarts((prev) => {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  };

  const decrease = (product: Product): void => {
    setCarts((prev) => {
      return prev
        .map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const remove = (product: Product): void => {
    setCarts((prev) => {
      return prev.filter((item) => item.id !== product.id);
    });
  };

  const totalCarts = carts.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = carts.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shipping = 0.08;
  const totalShipping = shipping * totalAmount;
  const payment = totalAmount + totalShipping;
  const clearCart = () => {
    setCarts([]);
  };

  return {
    carts,
    addToCart,
    increase,
    decrease,
    remove,
    totalCarts,
    totalAmount,
    totalShipping,
    payment,
    clearCart,
  };
}
