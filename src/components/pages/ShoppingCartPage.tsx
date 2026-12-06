import { NavLink } from "react-router";
import NavHeader from "../molecules/NavHeader";
import {
  ShoppingCart,
  Trash,
  CircleExclamationPoint,
  CreditCard,
  Play,
  FileCode,
  BookOpenText,
  ListChevronsUpDown,
  CodeXml,
  Workflow,
  GraphRing,
} from "lucide-react";
import keyboard from "../../assets/images/shopping-cart/keyboard.webp";
import { useState } from "react";
import Overview from "../features/shopping-cart/documentation/Overview";

const tabs = [
  { id: "overview", label: "Overview", icon: BookOpenText },
  { id: "how-works", label: "How it Works", icon: ListChevronsUpDown },
  { id: "code-example", label: "Code Example", icon: CodeXml },
  { id: "data-flow", label: "Data Flow", icon: Workflow },
  { id: "edge-cases", label: "Edge Cases", icon: GraphRing },
];

function ProductCatalog() {
  const [tabActive, setTabActive] = useState("overview");

  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4 mb-10">
        {/* Page Header */}
        <NavHeader />
        <section>
          <div className="flex items-center justify-start border border-gray-200 rounded-lg">
            <NavLink
              to="demo"
              className={({ isActive }) =>
                `px-5 py-2 font-semibold flex items-center gap-2 ${isActive ? "border-b-2 border-purple-600" : "border-b-2 border-transparent"}`
              }
            >
              <Play size={18} />
              Live Demo
            </NavLink>
            <NavLink
              to="demo"
              className={({ isActive }) =>
                `px-5 py-2 font-semibold flex items-center gap-2 ${isActive ? "border-b-2 border-purple-600" : "border-b-2 border-transparent"}`
              }
            >
              <FileCode size={18} />
              Documentation
            </NavLink>
          </div>
        </section>

        {/* Product Catalog */}
        <section className="mt-4 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3">
          <div className="min-w-0 rounded-lg border border-gray-200 p-3 shadow-lg">
            <h2 className="font-bold text-xl mb-6">Product Catalog</h2>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-2">
                <div className="h-25 rounded-lg p-2">
                  <img
                    src={keyboard}
                    alt="keyboard"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold">Mechanical Keyboard</p>
                  <span className="text-xs text-gray-400">Accessories</span>
                  <span className="font-bold text-xs">Rp. 5000</span>
                  <span className="font-bold text-xs">Stock: 5</span>
                  <button className="w-full flex gap-1 items-center justify-center mt-2 py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer">
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="min-w-0 rounded-lg border border-gray-200 p-2 flex flex-col shadow-lg">
            <div className="flex p-3 items-center justify-between">
              <div className="flex items-center gap-2 font-bold">
                <ShoppingCart size={18} /> Your Cart
              </div>
              <div className="bg-blue-100 rounded-lg px-2 py-1 text-sm font-bold text-blue-600">
                3 items
              </div>
            </div>
            <div className="p-2 px-0 border-t border-gray-300">
              <div className="flex p-1 items-center justify-between">
                <img
                  src={keyboard}
                  alt="keyboard"
                  className="w-10 h-10 object-contain"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-black">
                    Mechanical Keyboard
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    Rp. 5000
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer">
                    -
                  </button>
                  <span className="text-xs text-gray-700">1</span>
                  <button className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer">
                    +
                  </button>
                </div>
                <div>
                  <Trash size={14} />
                </div>
              </div>
              <div className="border-t border-gray-200"></div>
              <div className="flex p-1 items-center justify-between">
                <img
                  src={keyboard}
                  alt="keyboard"
                  className="w-10 h-10 object-contain"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-black">
                    Mechanical Keyboard
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    Rp. 5000
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer">
                    -
                  </button>
                  <span className="text-xs text-gray-700">1</span>
                  <button className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer">
                    +
                  </button>
                </div>
                <div>
                  <Trash size={14} />
                </div>
              </div>
            </div>
            <div className="mt-auto border-t border-gray-300">
              <div className="p-1 gap-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-black">Subtotal (3 Item)</span>
                  <span className="text-sm font-semibold text-black">
                    Rp 10.000
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-black flex gap-2 items-center">
                    Shipping{" "}
                    <CircleExclamationPoint
                      size={16}
                      className="text-gray-400"
                    />
                  </span>
                  <span className="text-sm font-semibold text-black">
                    Rp 8.000
                  </span>
                </div>
                <div className="flex p-2 px-2 mt-2 rounded-lg items-center justify-between bg-purple-100">
                  <span className="text-lg font-bold text-black">Total</span>
                  <span className="font-bold text-lg text-purple-600">
                    Rp 18.000
                  </span>
                </div>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                <button className="w-full p-2 flex items-center justify-center font-bold text-white bg-purple-600 rounded-lg gap-1 text-sm">
                  <CreditCard size={16} />
                  Continue to Checkout &rarr;
                </button>
                <button className="w-full p-2 flex items-center justify-center font-bold text-black text-sm gap-1 border border-gray-300 rounded-lg">
                  <Trash size={16} />
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Detail */}
        <section className="mt-4 rounded-lg border border-gray-200">
          <div className="flex gap-3 border-b border-gray-300">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActiveTab = tabActive === tab.id;
              return (
                <button
                  type="button"
                  onClick={() => setTabActive(tab.id)}
                  key={tab.id}
                  id={tab.id}
                  className={`flex items-center font-semibold text-sm gap-2 px-4 py-2 cursor-pointer ${isActiveTab ? "border-b-2 border-blue-600 text-blue-700" : "border-transparent text-gray-500 hover:text-blue-600"}`}
                >
                  <Icon size={16} /> {tab.label}
                </button>
              );
            })}
          </div>
          <div className="px-4 py-2 h-40">
            {tabActive === "overview" && <Overview />}
            {/* <p className="font-bold text-md text-black">Overview</p>
            <span className="text-sm font-normal text-gray-400">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Molestias, officiis corporis laboriosam sapiente velit ipsa.
            </span> */}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProductCatalog;
