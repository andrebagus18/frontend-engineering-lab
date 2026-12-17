const edgeCases = [
  {
    scenario: "Empty Cart",
    behavior: "Display an empty cart message when no products have been added.",
  },
  {
    scenario: "Duplicate Product",
    behavior: "Increase the quantity instead of adding another cart entry.",
  },
  {
    scenario: "Out of Stock",
    behavior: "Disable the Add to Cart button when stock is zero.",
  },
  {
    scenario: "Maximum Stock",
    behavior: "Prevent users from exceeding the available product stock.",
  },
  {
    scenario: "Quantity Below One",
    behavior:
      "Prevent invalid quantities or remove the item when quantity reaches zero.",
  },
  {
    scenario: "API Loading",
    behavior: "Display a loading indicator while products are being retrieved.",
  },
  {
    scenario: "API Error",
    behavior: "Display an error message when the product request fails.",
  },
  {
    scenario: "Remove Product",
    behavior: "Remove the selected product from the cart.",
  },
];

function EdgeCases() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Edge Cases</h2>
        <p className="mt-2 text-sm text-gray-500">
          Explore special scenarios and how the application should handle them.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-semibold">Scenario</th>
              <th className="px-4 py-3 font-semibold">Expected Behavior</th>
            </tr>
          </thead>

          <tbody>
            {edgeCases.map((item) => (
              <tr key={item.scenario} className="border-t border-gray-200">
                <td className="px-4 py-4 font-medium">{item.scenario}</td>
                <td className="px-4 py-4 leading-6 text-gray-500">
                  {item.behavior}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default EdgeCases;
