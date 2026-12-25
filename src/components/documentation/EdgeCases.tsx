function EdgeCases() {
  return (
    <section id="edge-cases" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">Edge Cases</h3>
        <p className="mt-2 text-sm text-gray-600">
          These scenarios cover unexpected conditions that may affect the
          checkout process and user experience.
        </p>
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <h4 className="font-semibold text-rose-800">Empty Shopping Cart</h4>
          <p className="mt-1 text-sm text-gray-600">
            Prevent checkout when no products are available in the cart.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">
            Missing Shipping Information
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Display validation messages for empty required fields.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">
            Invalid Email or Phone Number
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Reject values that do not match the required formats.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">Invalid Postal Code</h4>
          <p className="mt-1 text-sm text-gray-600">
            Reject non-numeric or incorrectly sized postal codes.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">
            No Payment Method Selected
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Prevent checkout and show a warning message.
          </p>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
          <h4 className="font-semibold text-sky-800">
            User Closes Order Modal
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Return to checkout without clearing the cart.
          </p>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
          <h4 className="font-semibold text-sky-800">
            Multiple Checkout Clicks
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Prevent repeated actions or duplicate confirmation flows.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <h4 className="font-semibold text-emerald-800">Continue Shopping</h4>
          <p className="mt-1 text-sm text-gray-600">
            Clear cart data and navigate back to Shopping Cart after success.
          </p>
        </div>
      </div>
    </section>
  );
}

export default EdgeCases;
