import {
  ShieldCheck,
  ArrowRight,
  Package,
  ShoppingBag,
  CircleExclamationPoint,
} from "lucide-react";
import type { CartItem } from "../../shopping-cart/types/product.types";
import { formatUSD } from "../../shopping-cart/utils/helper";

type OrderSummaryProps = {
  carts: CartItem[];
  totalCarts: number;
  totalAmount: number;
  totalShipping: number;
  payment: number;
  onCheckout: () => void;
};

function OrderSummary({
  carts,
  totalCarts,
  totalAmount,
  totalShipping,
  payment,
  onCheckout,
}: OrderSummaryProps) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 lg:sticky lg:top-6">
      <div className="flex items-center gap-3 border-b border-gray-300 py-2">
        <ShoppingBag size={20} className="text-violet-600" />
        <h2 className="font-semibold text-gray-900">Order Summary</h2>
      </div>
      {/* Product Item - Temporary UI */}
      <div className="space-y-2">
        {carts.map((item) => (
          <div className="flex items-center gap-3" key={item.id}>
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-800">
                {item.title}
              </p>
              <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
            </div>
            <p className="text-sm font-semibold text-gray-900">
              {formatUSD(item.price)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="space-y-3 border-t border-gray-300 pt-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">
              Subtotal{" "}
              <span className="font-semibold">({totalCarts} Items)</span>
            </span>
            <span className="font-medium text-gray-900">
              {formatUSD(totalAmount)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 flex gap-2 items-center">
              Shipping Fee{" "}
              <CircleExclamationPoint size={16} className="text-gray-400" />
            </span>
            <span className="font-medium text-gray-900">
              {formatUSD(totalShipping)}
            </span>
          </div>
          <div className="flex justify-between border-t border-gray-300">
            <span className="font-semibold text-gray-900">Total Payment</span>
            <span className="text-xl font-bold text-violet-600">
              {formatUSD(payment)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="flex w-full mt-2 items-center justify-center gap-2 rounded-lg bg-violet-600 py-2 font-semibold text-white transition hover:bg-violet-700 cursor-pointer"
        >
          Checkout
          <ArrowRight size={18} />
        </button>
        {/* <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
        <ShieldCheck size={15} />
        Secure checkout
      </div> */}
      </div>
    </section>
  );
}

export default OrderSummary;
