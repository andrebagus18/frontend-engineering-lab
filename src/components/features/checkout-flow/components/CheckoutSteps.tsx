import { MapPin, CreditCard, Package } from "lucide-react";

function CheckoutSteps() {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 mb-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white">
          <MapPin size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-violet-600">Shipping</p>
          <p className="text-xs text-gray-400">Address information</p>
        </div>
      </div>
      <div className="mx-4 h-px flex-1 bg-gray-200" />
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500">
          <CreditCard size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-500">Payment</p>
          <p className="text-xs text-gray-400">Payment method</p>
        </div>
      </div>
      <div className="mx-4 h-px flex-1 bg-gray-200" />
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500">
          <Package size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-500">Review</p>
          <p className="text-xs text-gray-400">Confirm order</p>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSteps;
