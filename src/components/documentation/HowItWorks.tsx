import { colors } from "../utils/colors";
import type { DocumentationData } from "./types/documentation.types";

type Props = {
  data: DocumentationData["howitworks"];
};

function HowItWorks({ data }: Props) {
  return (
    <section id="how-it-works" className="space-y-4">
      <div>
        <h3 className="text-xl font-semibold text-white">How It Works</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          {data.desc}
        </p>
      </div>
      <div className="space-y-4">
        {data.steps.map((step, index) => {
          const color = colors[index % colors.length];
          return (
            <div
              className="flex gap-4 rounded-xl border border-gray-800 p-4"
              key={step.title}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold border ${color.card} ${color.title}`}
              >
                {step.step}
              </div>
              <div>
                <h4 className={`font-semibold ${color.title}`}>{step.title}</h4>
                <p className="mt-1 text-sm text-slate-300">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-xl border border-blue-500 p-4">
        <h4 className="mb-3 font-semibold text-white">Validation Rules</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-400/30 text-slate-300">
              <tr>
                <th className="p-3">Field</th>
                <th className="p-3">Validation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 text-slate-300">
              {data.rules.map((rule) => (
                <tr>
                  <td className="p-3 font-medium">{rule.field}</td>
                  <td className="p-3">{rule.validation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
