function HowItWorks() {
  return (
    <section id="how-it-works" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">How It Works</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-600">
          The Shopping Cart feature follows a process that allows users to
          manage selected products before proceeding to checkout.
        </p>
      </div>
      <div className="space-y-4">
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            01
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Browse Product</h4>
            <p className="mt-1 text-sm text-gray-600">
              Users explore the available products and select the products they
              want to purchase.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            02
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Ad to Cart</h4>
            <p className="mt-1 text-sm text-gray-600">
              When users click the Add to Cart button, the selected product is
              added to the cart. If the product already exists in the cart, its
              quantity increases instead of creating a duplicate item.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            03
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Manage Cart Item</h4>
            <p className="mt-1 text-sm text-gray-600">
              When users click the Add to Cart button, the selected product is
              added to the cart. If the product already exists in the cart, its
              quantity increases instead of creating a duplicate item.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
            04
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Calculate Payment</h4>
            <p className="mt-1 text-sm text-gray-600">
              The application dynamically calculates: Total number of items.
              Subtotal based on product prices and quantities. Shipping fee.
              Total payment.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 font-bold text-rose-700">
            05
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Persist Cart Data</h4>
            <p className="mt-1 text-sm text-gray-600">
              Cart changes are synchronized with sessionStorage, allowing cart
              information to remain available during the current tab session.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700">
            06
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              Continue to Checkout
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Users click Continue to Checkout to proceed to Checkout Flow.
              However, if the cart is empty, checkout navigation is prevented.
            </p>
          </div>
        </div>
        {/* <div className="flex gap-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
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
        </div> */}
      </div>
      <div className="rounded-xl border border-gray-200 p-4">
        <h4 className="mb-3 font-semibold text-gray-900">Cart Rules</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="p-3">Add New Product</th>
                <th className="p-3">
                  Add the product with an initial quantity of 1.
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr>
                <td className="p-3 font-medium">Add Existing Product</td>
                <td className="p-3"> Increase its existing quantity.</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Increase Quantity </td>
                <td className="p-3">
                  Add one to the selected product quantity.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Decrease Quantity</td>
                <td className="p-3">
                  Subtract one from the selected product quantity.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Quantity Reaches Zero</td>
                <td className="p-3">Remove the product from the cart.</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Remove Product</td>
                <td className="p-3">
                  Remove the selected product immediately.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Empty Cart</td>
                <td className="p-3">Display the empty cart state.</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Continue to Checkout</td>
                <td className="p-3">
                  Navigate only when the cart contains products.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
