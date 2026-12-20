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
          <h4 className="font-semibold text-rose-800">Add Duplicate Product</h4>
          <p className="mt-1 text-sm text-gray-600">
            ncrease the existing product quantity instead of creating a
            duplicate.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">Decrease Quantity</h4>
          <p className="mt-1 text-sm text-gray-600">
            Reduce the selected product quantity by one.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">
            Quantity Reaches Zero
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Automatically remove the product from the cart.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">Remove Cart Item</h4>
          <p className="mt-1 text-sm text-gray-600">
            Remove only the selected product without affecting other items.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">Empty Cart</h4>
          <p className="mt-1 text-sm text-gray-600">
            Display an empty cart message and hide or disable checkout access.
          </p>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
          <h4 className="font-semibold text-sky-800">
            Checkout with Empty Cart
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Prevent navigation to Checkout Flow.
          </p>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
          <h4 className="font-semibold text-sky-800">Refresh Browser Tab</h4>
          <p className="mt-1 text-sm text-gray-600">
            Restore cart data from sessionStorage.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <h4 className="font-semibold text-emerald-800">
            Invalid Stored Data
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Handle invalid sessionStorage data without breaking the cart
            interface.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <h4 className="font-semibold text-emerald-800">
            Multiple Cart Items
          </h4>
          <p className="mt-1 text-sm text-gray-600">
            Calculate item count and payment totals correctly across all
            products.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <h4 className="font-semibold text-emerald-800">Clear Cart</h4>
          <p className="mt-1 text-sm text-gray-600">
            emove all cart items and update the cart summary.
          </p>
        </div>
      </div>
    </section>
  );
}

export default EdgeCases;
