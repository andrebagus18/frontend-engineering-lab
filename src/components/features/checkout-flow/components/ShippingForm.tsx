import { Truck } from "lucide-react";
import type { Shipping, ShippingErrors } from "../types/checkout.types";
import type { Dispatch, SetStateAction } from "react";
import { filterPhoneInput } from "../utils/helper";

type ShippingProps = {
  form: Shipping;
  setForm: Dispatch<SetStateAction<Shipping>>;
  errors: ShippingErrors;
  setErrors: Dispatch<SetStateAction<ShippingErrors>>;
};

function ShippingForm({ form, setForm, errors, setErrors }: ShippingProps) {
  return (
    <section className="rounded-xl border border-blue-500 bg-blue-900/10 p-4 mb-3">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-blue-900/10 border border-blue-500 p-2 text-blue-500">
          <Truck size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-white">Shipping Information</h2>
          <p className="text-sm text-slate-300">
            Where should we deliver your order?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm font-medium text-white">Full Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="Enter your full name"
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.name}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-white">Email</label>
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
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.email && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.email}
            </p>
          )}
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-white">Phone Number</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => {
              const cleanPhone = filterPhoneInput(e.target.value);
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
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.phone && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="space-y-1 sm:col-span-2">
          <label className="text-sm font-medium text-white">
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
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.address && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.address}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-white">City</label>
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
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.city && (
            <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
              {errors.city}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-white">Postal Code</label>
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
            className="w-full rounded-lg mt-1 border border-gray-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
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
