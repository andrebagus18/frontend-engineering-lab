import { CircleX, X } from "lucide-react";
import type { CartItem } from "../../shopping-cart/types/product.types";
import { formatUSD } from "../../shopping-cart/utils/helper";

type CheckoutModalProps = {
  carts: CartItem[];
  payment: number;
  checkoutModal: boolean;
  onClose: () => void;
  onOpen: () => void;
};

function CheckoutModal({
  carts,
  payment,
  checkoutModal,
  onClose,
  onOpen,
}: CheckoutModalProps) {
  if (!checkoutModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Order Details</h2>
          <button onClick={onClose} className="text-gray-500 cursor-pointer">
            <CircleX size={20} className="text-red-500" />
          </button>
        </div>
        {/* Content cart */}
        <div className="max-h-72 space-y-4 overflow-y-auto">
          {carts.map((cart) => (
            <div
              key={cart.id}
              className="flex items-center gap-3 border-b border-gray-200"
            >
              <img
                src={cart.images[0]}
                alt={cart.title}
                className="h-14 w-14 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="font-medium">{cart.title}</p>
                <p className="text-sm text-gray-500">{cart.category}</p>
              </div>
              <p className="font-semibold flex gap-1 items-center">
                {formatUSD(cart.price)} <X size={16} /> {cart.quantity}
              </p>
            </div>
          ))}
        </div>

        {/* Total payment */}
        <div className="mt-5 border-t pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total Payment</span>
            <span>{formatUSD(payment)}</span>
          </div>

          <button
            onClick={onOpen}
            className="mt-5 w-full rounded-lg bg-violet-600 py-3 font-semibold text-white hover:bg-violet-700 focus:outline-0 cursor-pointer"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
