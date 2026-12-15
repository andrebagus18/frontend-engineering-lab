import { Truck } from "lucide-react";
import type { Shipping } from "../types/CHeckout.types";

type ShippingProps = {
  form: Shipping;
};

function ShippingForm() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 mb-3">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
          <Truck size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-gray-900">Shipping Information</h2>
          <p className="text-sm text-gray-500">
            Where should we deliver your order?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Street Address
          </label>
          <textarea
            rows={3}
            placeholder="Enter your full address"
            className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">City</label>
          <input
            type="text"
            placeholder="Enter city"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Postal Code
          </label>
          <input
            type="text"
            placeholder="Enter postal code"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
      </div>
    </section>
  );
}

export default ShippingForm;
