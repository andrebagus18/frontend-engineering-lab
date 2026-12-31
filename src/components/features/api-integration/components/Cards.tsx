import { Globe, Clock3, Braces, Send } from "lucide-react";

function Cards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
        {
          title: "HTTP Methods",
          desc: "GET, POST, PUT, PATCH, DELETE",
          icon: Globe,
        },
        {
          title: "Axios",
          desc: "Make HTTP requests",
          icon: Send,
        },
        {
          title: "Async Operations",
          desc: "Handle asynchronous data",
          icon: Clock3,
        },
        {
          title: "JSON Response",
          desc: "Process API response data",
          icon: Braces,
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border p-4 border-blue-900 bg-gray-900"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
              <Icon size={19} />
            </div>
            <h3 className="text-sm font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-xs text-slate-300">{item.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Cards;
