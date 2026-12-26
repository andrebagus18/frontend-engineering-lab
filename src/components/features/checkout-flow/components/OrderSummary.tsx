import { ArrowRight, ShoppingBag, CircleExclamationPoint } from "lucide-react";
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
    <section className="min-w-0 flex flex-col gap-3 rounded-xl border border-blue-500 bg-blue-900/10 p-4 lg:sticky lg:top-6 h-120">
      <div className="flex items-center gap-3 border-b border-gray-300 py-2">
        <ShoppingBag size={20} className="text-white" />
        <h2 className="font-semibold text-white">Order Summary</h2>
      </div>
      {/* Product Item - Temporary UI */}
      <div className="space-y-2 overflow-y-scroll scrollbar-none ">
        {carts.map((item) => (
          <div
            className="flex items-center gap-2 border-b border-gray-800"
            key={item.id}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-400/30">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {item.title}
              </p>
              <p className="text-xs text-slate-300">
                Quantity: {item.quantity}
              </p>
            </div>
            <p className="text-sm font-semibold text-green-500">
              {formatUSD(item.price)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="space-y-2 border-t border-gray-800 pt-2">
          <div className="flex justify-between text-sm">
            <span className="text-white">
              Subtotal <span className="font-bold">({totalCarts} Items)</span>
            </span>
            <span className="font-medium text-green-500">
              {formatUSD(totalAmount)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white flex gap-2 items-center">
              Shipping Fee{" "}
              <CircleExclamationPoint size={16} className="text-slate-300" />
            </span>
            <span className="font-semibold text-green-500">
              {formatUSD(totalShipping)}
            </span>
          </div>
          <div className="flex justify-between border-t border-gray-800">
            <span className="font-semibold text-white">Total Payment</span>
            <span className="text-xl font-bold text-green-500">
              {formatUSD(payment)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="flex w-full mt-2 items-center justify-center gap-2 rounded-lg bg-blue-900/20 py-2 font-semibold text-blue-500 transition hover:bg-blue-900/30 cursor-pointer border border-blue-500"
        >
          Checkout
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default OrderSummary;
