import { colors } from "../utils/colors";
import type { DocumentationData } from "./types/documentation.types";

type Props = {
  data: DocumentationData["overview"];
};

function Overview({ data }: Props) {
  return (
    <section id="overview" className="space-y-4">
      <div>
        <h3 className="text-xl font-semibold text-white">Overview</h3>
        <p className="mt-1 leading-relaxed text-slate-300">{data.desc}</p>
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-white">Key Concepts</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.keyConcepts.map((concept, index) => {
            const color = colors[index % colors.length];
            return (
              <div
                className={`rounded-xl border ${color.card} p-4`}
                key={concept.title}
              >
                <h4 className={`font-semibold ${color.title}`}>
                  {concept.title}
                </h4>
                <p className="mt-1 text-sm text-slate-300">{concept.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="mb-1 text-lg font-bold text-white">Main Features</h3>
        <ul className="space-y-2 text-sm">
          {data.mainFeatures.map((item) => (
            <li className="text-slate-300 flex gap-2">
              <span className="text-green-500 font-bold">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Overview;
