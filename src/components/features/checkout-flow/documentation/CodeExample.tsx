import CodeBlock from "../../../molecules/CodeBlock";

type CodeExampleProps = {
  sectionCode: {
    title: string;
    description: string;
    code: string;
    language: string;
  }[];
};

function CodeExample({ sectionCode }: CodeExampleProps) {
  //   const addToCartCode = `const addToCart = (product: Product) => {
  //   setCartItems((prevItems) => {
  //     const existingItem = prevItems.find(
  //       (item) => item.id === product.id
  //     );

  //     if (existingItem) {
  //       return prevItems.map((item) =>
  //         item.id === product.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     }

  //     return [...prevItems, { ...product, quantity: 1 }];
  //   });
  // };`;

  return (
    <section id="code-example" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Code Examples</h2>
        <p className="text-sm text-gray-500">
          Explore the core implementation of the shopping cart.
        </p>
      </div>
      <div className="space-y-3">
        {sectionCode.map((item) => (
          <div>
            <div className="mb-2">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.description}</p>
            </div>
            <CodeBlock code={item.code} language={item.language} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default CodeExample;
