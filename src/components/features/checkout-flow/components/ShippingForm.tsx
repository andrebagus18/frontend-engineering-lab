import { Truck } from "lucide-react";
import type { Shipping, ShippingErrors } from "../types/checkout.types";
import type { Dispatch, SetStateAction } from "react";
import { usePhoneInput } from "../utils/helper";

type ShippingProps = {
  form: Shipping;
  setForm: Dispatch<SetStateAction<Shipping>>;
  errors: ShippingErrors;
  setErrors: Dispatch<SetStateAction<ShippingErrors>>;
};

function ShippingForm({ form, setForm, errors, setErrors }: ShippingProps) {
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
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.name && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.name}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({
                ...prev,
                email: e.target.value,
              }));
              setErrors((prev) => ({ ...prev, email: "" }));
            }}
            placeholder="name@gmail.com"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.email && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.email}
            </p>
          )}
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => {
              const cleanPhone = usePhoneInput(e.target.value);
              if (cleanPhone !== null) {
                setForm((prev) => ({
                  ...prev,
                  phone: cleanPhone,
                }));
                setErrors((prev) => ({
                  ...prev,
                  phone: "",
                }));
              }
            }}
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.phone && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Street Address
          </label>
          <textarea
            rows={3}
            value={form.address}
            onChange={(e) => {
              setForm((prev) => ({
                ...prev,
                address: e.target.value,
              }));
              setErrors((prev) => ({ ...prev, address: "" }));
            }}
            placeholder="Enter your full address"
            className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.address && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.address}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">City</label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => {
              setForm((prev) => ({
                ...prev,
                city: e.target.value,
              }));
              setErrors((prev) => ({ ...prev, city: "" }));
            }}
            placeholder="Enter city"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.city && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.city}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Postal Code
          </label>
          <input
            type="text"
            value={form.postalCode}
            onChange={(e) => {
              setForm((prev) => ({
                ...prev,
                postalCode: e.target.value,
              }));
              setErrors((prev) => ({
                ...prev,
                postalCode: "",
              }));
            }}
            placeholder="Enter postal code"
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          {errors.postalCode && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.postalCode}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ShippingForm;
