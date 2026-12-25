import NavHeader from "../molecules/NavHeader";
import { Play, FileCode } from "lucide-react";
import { useState, useRef } from "react";
import { useOutletContext } from "react-router";
import ContentCart from "../features/shopping-cart/components/ContentCart";
import Documentation from "../documentation/Documentation";
import { useProducts } from "../features/shopping-cart/hooks/useProducts";
import { useCarts } from "../features/shopping-cart/hooks/useCarts";
import { shoppingData } from "../features/shopping-cart/documentation/documentation.data";

const contentTabs = [
  { id: "demo", label: "Live Demo", icon: Play },
  { id: "documentation", label: "Documentation", icon: FileCode },
];

function ProductCatalog() {
  const { tabActive, setTabActive, sections, sectionCode } = useOutletContext<{
    tabActive: string;
    setTabActive: (tab: string) => void;
    sections: {
      id: string;
      title: string;
      icon: React.ElementType;
    }[];
    sectionCode: {
      title: string;
      description: string;
      code: string;
    }[];
  }>();
  const { products, loading, error } = useProducts();
  const {
    carts,
    addToCart,
    increase,
    decrease,
    remove,
    totalCarts,
    totalAmount,
    payment,
    clearCart,
  } = useCarts();
  const [isActiveTab, setIsActiveTab] = useState("demo");
  const useDemo = useRef<HTMLDivElement>(null);
  const useDesc = useRef<HTMLDivElement>(null);
  const scrollClick = (id: string) => {
    setIsActiveTab(id);
    const target = id === "demo" ? useDemo.current : useDesc.current;
    target?.scrollIntoView({
      block: "start",
      behavior: "smooth",
    });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4 mb-10">
        {/* Page Header */}
        <NavHeader />
        <section>
          <div className="flex items-center justify-start border border-blue-500 rounded-lg">
            {contentTabs.map((content) => {
              const Icon = content.icon;
              const tab = isActiveTab === content.id;
              return (
                <button
                  type="button"
                  key={content.id}
                  onClick={() => scrollClick(content.id)}
                  className={`px-5 py-2 font-semibold flex items-center gap-2 cursor-pointer ml-1 ${tab ? "border-b-2 border-blue-600 text-blue-500" : "border-b-2 border-transparent text-gray-500"}`}
                >
                  <Icon size={18} />
                  {content.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Product Catalog */}
        <div ref={useDemo} className="mt-4">
          <ContentCart
            products={products}
            loading={loading}
            error={error}
            carts={carts}
            addToCart={addToCart}
            increase={increase}
            decrease={decrease}
            remove={remove}
            totalCarts={totalCarts}
            total={totalAmount}
            payment={payment}
            clearCart={clearCart}
          />
        </div>

        {/* Feature Detail */}
        <div ref={useDesc} className="mt-6">
          <Documentation
            tabActive={tabActive}
            setTabActive={setTabActive}
            sections={sections}
            sectionCode={sectionCode}
            data={shoppingData}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductCatalog;
