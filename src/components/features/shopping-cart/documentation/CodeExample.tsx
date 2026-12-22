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
  return (
    <section id="code-example" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Code Examples</h2>
        <p className="mt-2 text-sm text-slate-500">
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
