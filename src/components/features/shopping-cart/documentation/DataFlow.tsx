function DataFlow() {
  return (
    <section id="data-flow" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">Data Flow</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          The Shopping Cart feature manages product data from the product
          listing to the cart summary and checkout navigation.
        </p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <div className="space-y-3 text-center">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="font-bold text-indigo-800">Product Listing</p>
            <p className="text-xs text-gray-600">
              The application retrieves product information and displays
              available products
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
            <p className="font-bold text-violet-800">Add to Cart</p>
            <p className="text-xs text-gray-600">
              When a user selects a product, the addToCart function receives the
              selected product
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-3">
              <p className="font-semibold text-sky-800">Cart State</p>
              <p className="text-xs text-gray-600">
                The useCarts hook manages cart items using React useState.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-semibold text-emerald-800">Cart Updates</p>
              <p className="text-xs text-gray-600">
                Users can modify their cart through the following operations:
                increase updates product quantity. decrease reduces product
                quantity. remove removes a selected product. addToCart adds new
                products or increments existing ones.
              </p>
            </div>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="font-bold text-amber-800">Session Storage</p>
            <p className="text-xs text-gray-600">
              A useEffect synchronizes cart state with sessionStorage whenever
              cart data changes
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="font-bold text-indigo-800">Derived Calculations</p>
            <p className="text-xs text-gray-600">
              The application uses reduce to calculate: totalCarts totalAmount
              totalShipping payment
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
            <p className="font-bold text-emerald-800">Cart UI</p>
            <p className="text-xs text-gray-600">
              The Shopping Cart page receives cart data and displays products,
              quantities, and payment summaries
            </p>
          </div>
          <div className="text-gray-400">↓</div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
            <p className="font-bold text-rose-800">Checkout Navigation</p>
            <p className="text-xs text-gray-600">
              When the cart contains products, users can navigate to Checkout
              Flow. Empty carts cannot proceed to checkout.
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
                <td className="p-3 font-mono text-indigo-700">carts</td>
                <td className="p-3">
                  Stores selected products and quantities.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">setCarts</td>
                <td className="p-3">Updates cart state.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">addTOCart</td>
                <td className="p-3">
                  Adds a product or increases its existing quantity
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">increase</td>
                <td className="p-3">Increases a selected product quantity.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">decrease</td>
                <td className="p-3">
                  Decreases quantity and removes items at zero.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">remove</td>
                <td className="p-3">Removes a selected product.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">totalCarts</td>
                <td className="p-3">
                  Calculates the total quantity of cart items.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">totalAmount</td>
                <td className="p-3">
                  Calculates the subtotal of all cart items.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">totalShipping</td>
                <td className="p-3">Calculates the shipping fee.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">payment</td>
                <td className="p-3">
                  Calculates the payment value based on the current cart
                  calculation.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-indigo-700">clearCart</td>
                <td className="p-3">Clears all cart items.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default DataFlow;
