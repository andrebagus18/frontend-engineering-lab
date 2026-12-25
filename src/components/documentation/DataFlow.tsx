function DataFlow() {
  return (
    <section id="data-flow" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">Data Flow</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Checkout data is managed by the parent page and passed to child
          components through props. Validation helpers handle format checking,
          while modal components manage the confirmation experience.
        </p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <div className="space-y-3 text-center">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="font-bold text-indigo-800">Shopping Cart</p>
            <p className="text-xs text-gray-600">Products and quantities</p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
            <p className="font-bold text-violet-800">CheckoutFlowPage</p>
            <p className="text-xs text-gray-600">
              Parent component and state management
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-3">
              <p className="font-semibold text-sky-800">ShippingForm</p>
              <p className="text-xs text-gray-600">Shipping data and errors</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-semibold text-emerald-800">PaymentMethod</p>
              <p className="text-xs text-gray-600">Selected payment option</p>
            </div>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="font-bold text-amber-800">Validation Helpers</p>
            <p className="text-xs text-gray-600">
              Email, phone, and postal code checks
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="font-bold text-indigo-800">OrderSummary</p>
            <p className="text-xs text-gray-600">
              Cart items and payment calculation
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
            <p className="font-bold text-sky-800">CheckoutModal</p>
            <p className="text-xs text-gray-600">
              Order detail review and Pay action
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="font-bold text-emerald-800">SuccessModal</p>
            <p className="text-xs text-gray-600">
              Checkout success confirmation{" "}
              <span className="text-xs italic font-light">
                (simulated payment confirmation)
              </span>
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
            <p className="font-bold text-rose-800">Clear Cart & Navigate</p>
            <p className="text-xs text-gray-600">
              Reset cart and return to Shopping Cart
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-semibold text-gray-900">
          State Responsibilities
        </h4>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">State</th>
                <th className="p-3">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr>
                <td className="p-3 font-mono text-indigo-700">form</td>
                <td className="p-3">Stores shipping information.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">errors</td>
                <td className="p-3">Stores shipping validation messages.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">paymentMethod</td>
                <td className="p-3">Stores selected payment method.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">paymentErrors</td>
                <td className="p-3">Stores payment validation messages.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">
                  isCheckoutOpen
                </td>
                <td className="p-3">Controls order detail modal visibility.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">isSuccessOpen</td>
                <td className="p-3">Controls success modal visibility.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">carts</td>
                <td className="p-3">
                  Stores selected products and quantities.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default DataFlow;
