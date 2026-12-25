import { colors } from "../utils/colors";
import type { DocumentationData } from "./types/documentation.types";

type Props = {
  data: DocumentationData["dataflow"];
};

function DataFlow({ data }: Props) {
  return (
    <section id="data-flow" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-white">Data Flow</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {data.desc}
        </p>
      </div>
      <div className="rounded-2xl border border-blue-500 p-5">
        <div className="space-y-2 text-center">
          {data.flows.map((flow, index) => {
            const color = colors[index % colors.length];
            return (
              <div key={flow.title}>
                <div className={`${color.card}rounded-xl border p-4`}>
                  <p className={`font-bold ${color.title}`}>{flow.title}</p>
                  <p className="text-xs text-slate-300">{flow.desc}</p>
                </div>
                {index !== data.flows.length - 1 && (
                  <div className="text-slate-300">↓</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-semibold text-white">
          State Responsibilities
        </h4>
        <div className="overflow-x-auto rounded-xl border border-blue-500">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-400/30 text-slate-300">
              <tr>
                <th className="p-3">State</th>
                <th className="p-3">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 text-slate-300">
              {data.stateRespon.map((item) => (
                <tr>
                  <td className="p-3 font-mono text-indigo-700">
                    {item.state}
                  </td>
                  <td className="p-3 text-slate-300">{item.responsibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default DataFlow;
