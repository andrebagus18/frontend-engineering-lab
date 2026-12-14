import { Wallet, CreditCard } from "lucide-react";

function PaymentMethod() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
          <CreditCard size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-gray-900">Payment Method</h2>
          <p className="text-sm text-gray-500">
            Choose your preferred payment method.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-violet-500 bg-violet-50/50 p-4">
          <div className="rounded-lg bg-white p-3 text-violet-600">
            <CreditCard size={22} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">
              Credit / Debit Card
            </p>
            <p className="text-xs text-gray-500">Pay using your bank card.</p>
          </div>
          <div className="h-4 w-4 rounded-full border-[5px] border-violet-600" />
        </div>

        <div className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-violet-300">
          <div className="rounded-lg bg-gray-50 p-3 text-gray-600">
            <Wallet size={22} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">
              Digital Wallet
            </p>
            <p className="text-xs text-gray-500">
              Pay using your digital wallet.
            </p>
          </div>
          <div className="h-4 w-4 rounded-full border border-gray-300" />
        </div>
      </div>
    </section>
  );
}

export default PaymentMethod;
