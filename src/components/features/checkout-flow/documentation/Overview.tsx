function Overview() {
  return (
    <section id="overview" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">Overview</h3>
        <p className="mt-2 leading-relaxed text-gray-600">
          Checkout Flow is the next step after Shopping Cart. Users complete
          their shipping details, choose a payment method, and review their
          order before confirming the purchase.
        </p>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-bold text-gray-900">Key Concepts</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
            <h4 className="font-semibold text-indigo-800">
              Shipping Information
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Collects customer details and delivery address through controlled
              inputs.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <h4 className="font-semibold text-emerald-800">Form Validation</h4>
            <p className="mt-1 text-sm text-gray-600">
              Checks required fields, email format, Indonesian phone numbers,
              and postal code format.
            </p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
            <h4 className="font-semibold text-violet-800">Payment Method</h4>
            <p className="mt-1 text-sm text-gray-600">
              Allows users to select Cash or Wallet as their payment option.
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
            <h4 className="font-semibold text-amber-800">Order Summary</h4>
            <p className="mt-1 text-sm text-gray-600">
              Displays selected products, quantities, subtotal, shipping fee,
              and total payment.
            </p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50 p-4">
            <h4 className="font-semibold text-sky-800">Order Confirmation</h4>
            <p className="mt-1 text-sm text-gray-600">
              Presents order details in a modal before the user confirms
              payment.
            </p>
          </div>
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
            <h4 className="font-semibold text-rose-800">Cart Management</h4>
            <p className="mt-1 text-sm text-gray-600">
              Clears cart data and navigates users back to Shopping Cart after
              successful checkout.
            </p>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-bold text-gray-900">Main Features</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>✓ Controlled shipping form inputs.</li>
          <li>✓ Email, phone number, and postal code validation.</li>
          <li>✓ Cash and Wallet payment selection.</li>
          <li>✓ Dynamic order summary.</li>
          <li>✓ Order detail confirmation modal.</li>
          <li>✓ Payment success modal.</li>
          <li>✓ Cart reset and navigation after checkout.</li>
        </ul>
      </div>
    </section>
  );
}

export default Overview;
