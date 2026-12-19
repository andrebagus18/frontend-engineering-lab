function HowItWorks() {
  return (
    <section id="how-it-works" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">How It Works</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-600">
          The checkout process follows a sequence of steps, starting from
          Shopping Cart and ending with a successful purchase confirmation.
        </p>
      </div>
      <div className="space-y-4">
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            01
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Shopping Cart</h4>
            <p className="mt-1 text-sm text-gray-600">
              Users review their selected products and click Continue to
              Checkout.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            02
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              Shipping Information
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Users provide their full name, email, phone number, street
              address, city, and postal code.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            03
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Payment Method</h4>
            <p className="mt-1 text-sm text-gray-600">
              Users select one of the available payment options: Cash or Wallet.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
            04
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Order Summary</h4>
            <p className="mt-1 text-sm text-gray-600">
              The sidebar displays cart items, quantities, subtotal, shipping
              fee, and total payment.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 font-bold text-rose-700">
            05
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Checkout Validation</h4>
            <p className="mt-1 text-sm text-gray-600">
              The application validates shipping information and payment
              selection. Invalid data triggers a warning alert.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700">
            06
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Order Detail Modal</h4>
            <p className="mt-1 text-sm text-gray-600">
              After successful validation, users review their order details and
              click Pay.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
            07
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Success Modal</h4>
            <p className="mt-1 text-sm text-gray-600">
              The application displays a successful checkout confirmation. Users
              can then choose Continue Shopping.
            </p>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 p-4">
        <h4 className="mb-3 font-semibold text-gray-900">Validation Rules</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-3">Field</th>
                <th className="p-3">Validation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr>
                <td className="p-3 font-medium">Full Name</td>
                <td className="p-3">Required</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Email</td>
                <td className="p-3">Valid email format</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Phone</td>
                <td className="p-3">Valid Indonesian phone format</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Address</td>
                <td className="p-3">Required</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">City</td>
                <td className="p-3">Required</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Postal Code</td>
                <td className="p-3">Exactly 5 numeric digits</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Payment</td>
                <td className="p-3">Cash or Wallet required</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
