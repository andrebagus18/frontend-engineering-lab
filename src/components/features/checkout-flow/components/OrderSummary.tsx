import { ShieldCheck, ArrowRight, Package, ShoppingBag } from "lucide-react";

function OrderSummary() {
  return (
    <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 lg:sticky lg:top-6">
      <div className="flex items-center gap-3">
        <ShoppingBag size={20} className="text-violet-600" />
        <h2 className="font-semibold text-gray-900">Order Summary</h2>
      </div>

      {/* Product Item - Temporary UI */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100">
            <Package className="text-gray-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-800">
              Product Name
            </p>
            <p className="text-xs text-gray-500">Qty: 2</p>
          </div>
          <p className="text-sm font-semibold text-gray-900">$200.00</p>
        </div>
      </div>

      <div className="space-y-3 border-t border-gray-100 pt-5">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-medium text-gray-900">$200.00</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Shipping Fee</span>
          <span className="font-medium text-gray-900">$10.00</span>
        </div>

        <div className="flex justify-between border-t border-gray-100 pt-4">
          <span className="font-semibold text-gray-900">Total Payment</span>
          <span className="text-xl font-bold text-violet-600">$210.00</span>
        </div>
      </div>

      <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700">
        Continue to Review
        <ArrowRight size={18} />
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
        <ShieldCheck size={15} />
        Secure checkout
      </div>
    </section>
  );
}

export default OrderSummary;
