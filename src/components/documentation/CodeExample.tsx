import CodeBlock from "../molecules/CodeBlock";

type CodeExampleProps = {
  sectionCode: {
    title: string;
    description: string;
    code: string;
    language?: string;
  }[];
};

function CodeExample({ sectionCode }: CodeExampleProps) {
  return (
    <section id="code-example" className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-white">Code Examples</h2>
        <p className="mt-2 text-sm text-slate-300">
          Explore the core implementation of the shopping cart.
        </p>
      </div>
      <div className="space-y-3">
        {sectionCode.map((item) => (
          <div key={item.title}>
            <div className="mb-2">
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{item.description}</p>
            </div>
            <CodeBlock code={item.code} language={item.language} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default CodeExample;
