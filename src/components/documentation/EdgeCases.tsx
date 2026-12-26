import { colors } from "../utils/colors";
import type { DocumentationData } from "./types/documentation.types";

type Props = {
  data: DocumentationData["edgecases"];
};

function EdgeCases({ data }: Props) {
  return (
    <section id="edge-cases" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-white">Edge Cases</h3>
        <p className="mt-2 text-sm text-slate-300">{data.desc}</p>
      </div>
      <div className="space-y-3">
        {data.cases.map((item, index) => {
          const color = colors[index % colors.length];
          return (
            <div
              className={`rounded-xl border ${color.card} p-4`}
              key={item.title}
            >
              <h4 className={`font-semibold ${color.title}`}>{item.title}</h4>
              <p className="mt-1 text-sm text-slate-300">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default EdgeCases;
