import { CircleCheckBig } from "lucide-react";

function Overview() {
  return (
    <section id="overview" className="space-y-2">
      <h2 className="text-xl font-semibold">Overview</h2>
      <span className="text-sm text-black">
        A shopping cart feature that allows users to browse products, add items
        to their cart, manage quantities, and calculate prices dynamically.
      </span>
      <div className="flex flex-col mt-2">
        <p className="font-bold text-md text-black">Features</p>
        <div className="flex flex-col">
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Product Catalog — Display available products with their details.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} /> Add
            to Cart — Add selected products to the shopping cart.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Quantity Management — Increase or decrease product quantities.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Remove Items — Remove individual products from the cart.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Stock Validation — Prevent users from exceeding available stock.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Price Calculation — Automatically calculate subtotal and total.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Empty Cart State — Display an informative message when the cart is
            empty.
          </span>
        </div>
      </div>
      <div className="flex flex-col mt-2">
        <p className="font-bold text-md text-black">Learning Objectives</p>
        <span className="text-sm text-black">
          By building this feature, you will learn how to:
        </span>
        <div className="flex flex-col">
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Manage application state using React useState.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} /> Work
            with arrays of objects.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} /> Pass
            data between components using props.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Handle user interactions and events.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} /> Use
            JavaScript array methods.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Fetch product data from an external API.
          </span>
          <span className="flex gap-2 items-center">
            <CircleCheckBig className="text-green-500 text-sm" size={14} />{" "}
            Separate UI components from business logic.
          </span>
        </div>
      </div>
    </section>
  );
}

export default Overview;
