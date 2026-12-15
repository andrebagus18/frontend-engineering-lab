import { Wallet, CreditCard } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { Payment, PaymentErrors } from "../types/checkout.types";

type PaymentProps = {
  paymentMethod: string;
  setPaymentMethod: Dispatch<SetStateAction<Payment | "">>;
  paymentErrors: string;
  setPaymentErrors: Dispatch<SetStateAction<PaymentErrors>>;
};

function PaymentMethod({
  paymentMethod,
  setPaymentMethod,
  paymentErrors,
  setPaymentErrors,
}: PaymentProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-4">
        <h2 className="font-semibold text-gray-900">Payment Method</h2>
        <p className="text-sm text-gray-500">
          Choose your preferred payment method.
        </p>
      </div>
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-200 p-4 transition hover:border-blue-500">
          <div>
            <div className="flex gap-2 items-center">
              <CreditCard size={20} />
              <p className="font-medium text-gray-900">Credit / Debit Card</p>
            </div>
            <p className="text-sm text-gray-500">
              Pay securely using your card
            </p>
          </div>
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={paymentMethod === "card"}
            onChange={(e) => {
              setPaymentMethod(e.target.value as Payment);
              setPaymentErrors("");
            }}
            className="h-4 w-4 accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-200 p-4 transition hover:border-blue-500">
          <div>
            <div className="flex gap-2 items-center">
              <Wallet size={20} />
              <p className="font-medium text-gray-900">Digital Wallet</p>
            </div>
            <p className="text-sm text-gray-500">
              Pay using your digital wallet
            </p>
          </div>
          <input
            type="radio"
            name="paymentMethod"
            value="wallet"
            checked={paymentMethod === "wallet"}
            onChange={(e) => setPaymentMethod(e.target.value as Payment)}
            className="h-4 w-4 accent-blue-600 cursor-pointer"
          />
        </label>
        {paymentErrors && (
          <p className="px-2 py-1 rounded-sm border-l-2 bg-red-200/40 border-red-500 text-red-500 text-sm w-full">
            {paymentErrors}
          </p>
        )}
      </div>
    </section>
  );
}

export default PaymentMethod;
