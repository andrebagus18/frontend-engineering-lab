import CodeBlock from "../../../molecules/CodeBlock";

function CodeExample() {
  const addToCartCode = `const addToCart = (product: Product) => {
  setCartItems((prevItems) => {
    const existingItem = prevItems.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      return prevItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevItems, { ...product, quantity: 1 }];
  });
};`;

  return (
    <section id="code-example" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Code Examples</h2>

        <p className="mt-2 text-sm text-gray-500">
          Explore the core implementation of the shopping cart.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold">Add Product to Cart</h3>

          <p className="mt-1 text-sm text-gray-500">
            Add a product to the cart or increase its quantity if it already
            exists.
          </p>
        </div>

        <CodeBlock code={addToCartCode} language="tsx" />
      </div>
    </section>
  );
}

export default CodeExample;
