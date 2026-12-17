import { ShoppingCart, Trash, CreditCard, ArrowRight } from "lucide-react";
import type { CartItem, Product } from "../types/product.types";
import { formatUSD } from "../utils/helper";
import { useNavigate } from "react-router";

type ProductProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
  carts: CartItem[];
  addToCart: (product: Product) => void;
  increase: (product: Product) => void;
  decrease: (product: Product) => void;
  remove: (product: Product) => void;
  totalCarts: number;
  total: number;
  payment: number;
  clearCart: () => void;
};

function ContentCart({
  products,
  loading,
  error,
  carts,
  addToCart,
  increase,
  decrease,
  remove,
  totalCarts,
  total,
  payment,
  clearCart,
}: ProductProps) {
  const navigate = useNavigate();
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section
      id="demo"
      className="mt-4 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3"
    >
      <div className="min-w-0 rounded-lg border border-gray-200 p-3 shadow-lg">
        <h2 className="font-bold text-xl mb-3 p-2 shadow-md shadow-gray-200">
          Product Catalog
        </h2>
        {loading ? (
          <div className="spinner">Loading</div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 items-stretch h-120 overflow-y-scroll scrollbar-none">
            {products.map((product) => (
              <div
                className="rounded-lg border border-gray-200 p-2 grid grid-rows-[100px_1fr_auto]"
                key={product.id}
              >
                <div className="h-25 rounded-lg p-2 flex flex-col">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="text-xs font-bold">{product.title}</p>
                  <span className="text-xs text-gray-500">
                    {product.category}
                  </span>
                  <span className="font-bold text-xs">$ {product.price}</span>
                  <span className="font-bold text-xs mb-2">
                    Stock: {product.stock}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-auto w-full flex gap-1 items-center justify-center py-1 font-semibold bg-purple-600 text-white text-xs rounded-lg cursor-pointer"
                  >
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-red-500">Not found!</p>
        )}
      </div>
      <div className="min-w-0 rounded-lg border border-gray-200 p-2 flex flex-col shadow-lg">
        <div className="flex p-3 items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <ShoppingCart size={18} /> Your Cart
          </div>
          <div className="bg-blue-100 rounded-lg px-2 py-1 text-sm font-bold text-blue-600">
            {totalCarts} items
          </div>
        </div>
        <div className="p-2 px-0 border-t border-gray-300">
          {carts.length > 0 ? (
            carts.map((cart) => (
              <div
                className="flex p-1 items-center justify-between border-b border-gray-200"
                key={cart.id}
              >
                <img
                  src={cart.images[0]}
                  alt={cart.title}
                  className="w-10 h-10 object-contain"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-black">
                    {cart.title}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    $ {cart.price}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => decrease(cart)}
                    className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xs text-gray-700">{cart.quantity}</span>
                  <button
                    onClick={() => increase(cart)}
                    className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer focus:outline-0"
                  >
                    +
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => remove(cart)}
                    className="rounded-full p-1 py-0 text-center bg-gray-100 cursor-pointer focus:outline-0"
                  >
                    <Trash size={14} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center mt-2">
              <p className="text-sm font-mono italic">Cart is empty!</p>
            </div>
          )}
        </div>
        <div className="mt-auto border-t border-gray-300">
          <div className="p-1 gap-2 mt-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-black">
                Subtotal{" "}
                <span className="font-semibold">({totalCarts} Items)</span>
              </span>
              <span className="text-sm font-semibold text-black">
                {formatUSD(total)}
              </span>
            </div>
            {/* <div className="flex justify-between items-center">
              <span className="text-sm text-black flex gap-1 items-center">
                Shipping{" "}
                <CircleExclamationPoint size={16} className="text-gray-400" />
              </span>
              <span className="text-sm font-semibold text-black">
                {formatUSD(shipping)}
              </span>
            </div> */}
            <div className="flex p-2 px-2 mt-2 rounded-lg items-center justify-between bg-purple-100">
              <span className="text-lg font-semibold text-black">
                Total Payment
              </span>
              <span className="font-bold text-lg text-purple-600">
                {formatUSD(payment)}
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-col gap-2">
            <button
              onClick={() => navigate("/checkout-flow")}
              className="w-full p-2 flex items-center justify-center font-bold text-white bg-purple-600 rounded-lg gap-1 text-sm cursor-pointer focus:outline-0"
            >
              <CreditCard size={16} />
              Continue to Checkout <ArrowRight size={18} />
            </button>
            <button
              onClick={clearCart}
              className="w-full p-2 flex items-center justify-center font-bold text-black text-sm gap-1 border border-gray-300 rounded-lg cursor-pointer focus:outline-0"
            >
              <Trash size={16} />
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentCart;
