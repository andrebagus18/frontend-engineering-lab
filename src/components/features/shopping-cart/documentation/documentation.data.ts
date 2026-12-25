import type { DocumentationData } from "../../../documentation/types/documentation.types";

export const shoppingData: DocumentationData = {
  overview: {
    desc: "Shopping Cart is a feature that allows users to collect and manage selected products before proceeding to checkout. Users can add products to their cart, adjust item quantities, remove products, and review their total payment. The cart data is stored in sessionStorage to maintain cart information during the current browser tab session.",
    keyConcepts: [
      {
        title: "State Management (useState)",
        desc: "Manage cart items and their quantities.",
      },
      {
        title: "Array Methods (find, map, filter)",
        desc: "Find products, update quantities, and remove cart items.",
      },
      {
        title: "Derived State (reduce)",
        desc: "Calculate total items and total payment dynamically.",
      },
      {
        title: "Session Storage",
        desc: "Persist cart data during the current browser tab session.",
      },
      {
        title: "Component Composition",
        desc: "Separate cart functionality into reusable components.",
      },
      {
        title: "TypeScript Types",
        desc: "Define product and cart item structures.",
      },
      {
        title: "Conditional Rendering",
        desc: "Display different UI states depending on whether the cart is empty.",
      },
      {
        title: "Programmatic Navigation",
        desc: "Navigate users to Checkout Flow when the cart contains products.",
      },
    ],
    mainFeatures: [
      "Add products to the shopping cart.",
      "Automatically increase quantity when an existing product is added again.",
      "Increase and decrease product quantities.",
      "Remove individual products from the cart.",
      "Display the total number of items.",
      "Calculate subtotal and total payment dynamically.",
      "Persist cart data using sessionStorage.",
      "Prevent checkout navigation when the cart is empty.",
    ],
  },
  howitworks: {
    desc: "The Shopping Cart feature follows a process that allows users to manage selected products before proceeding to checkout.",
    steps: [
      {
        step: 1,
        title: "Browse Product",
        desc: "Users explore the available products and select the products they want to purchase.",
      },
      {
        step: 2,
        title: "Add to Cart",
        desc: "When users click the Add to Cart button, the selected product is added to the cart. If the product already exists in the cart, its quantity increases instead of creating a duplicate item.",
      },
      {
        step: 3,
        title: "Manage Cart Item",
        desc: "When users click the Add to Cart button, the selected product is added to the cart. If the product already exists in the cart, its quantity increases instead of creating a duplicate item.",
      },
      {
        step: 4,
        title: "Calculate Payment",
        desc: "The application dynamically calculates: Total number of items. Subtotal based on product prices and quantities. Shipping fee. Total payment.",
      },
      {
        step: 5,
        title: "Persist Cart Data",
        desc: "Cart changes are synchronized with sessionStorage, allowing cart information to remain available during the current tab session.",
      },
      {
        step: 6,
        title: "Continue to Checkout",
        desc: "Users click Continue to Checkout to proceed to Checkout Flow. However, if the cart is empty, checkout navigation is prevented.",
      },
      //   {
      //     step: 7,
      //     title: "Success Modal",
      //     desc: "The application displays a successful checkout confirmation. Users can then choose Continue Shopping.",
      //   },
    ],
    rules: [
      {
        field: "Add New Product",
        validation: "Add the product with an initial quantity of 1.",
      },
      {
        field: "Add Existing Product",
        validation: "Increase its existing quantity.",
      },
      {
        field: "Increase Quantity",
        validation: "Add one to the selected product quantity.",
      },
      {
        field: "Decrease Quantity",
        validation: "Subtract one from the selected product quantity.",
      },
      {
        field: "Quantity Reaches Zero",
        validation: "Remove the product from the cart.",
      },
      {
        field: "Remove Product",
        validation: "Remove the selected product immediately.",
      },
      { field: "Empty Cart", validation: "Display the empty cart state." },
      {
        field: "Continue to Checkout",
        validation: "Navigate only when the cart contains products.",
      },
    ],
  },
  dataflow: {
    desc: "The Shopping Cart feature manages product data from the product listing to the cart summary and checkout navigation.",
    flows: [
      {
        title: "Product Listing",
        desc: "The application retrieves product information and displays available products",
      },
      {
        title: "Add to Cart",
        desc: "When a user selects a product, the addToCart function receives the selected product",
      },
      {
        title: "Cart State",
        desc: "The useCarts hook manages cart items using React useState.",
      },
      {
        title: "Cart Updates",
        desc: "Users can modify their cart through the following operations: increase updates product quantity. decrease reduces product quantity. remove removes a selected product. addToCart adds new products or increments existing ones.",
      },
      {
        title: "Session Storage",
        desc: "A useEffect synchronizes cart state with sessionStorage whenever cart data changes",
      },
      {
        title: "Derived Calculations",
        desc: "The application uses reduce to calculate: totalCarts totalAmount totalShipping payment",
      },
      { title: "CheckoutModal", desc: "Order detail review and Pay action" },
      {
        title: "Cart UI",
        desc: "The Shopping Cart page receives cart data and displays products,  quantities, and payment summaries",
      },
      {
        title: "Checkout Navigation",
        desc: "When the cart contains products, users can navigate to Checkout Flow. Empty carts cannot proceed to checkout.",
      },
    ],
    stateRespon: [
      {
        state: "carts",
        responsibility: "Stores selected products and quantities.",
      },
      {
        state: "setCarts",
        responsibility: "Updates cart state.",
      },
      {
        state: "addToCart",
        responsibility: "Adds a product or increases its existing quantity",
      },
      {
        state: "increase",
        responsibility: "Increases a selected product quantity.",
      },
      {
        state: "decrease",
        responsibility: "Decreases quantity and removes items at zero.",
      },
      {
        state: "remove",
        responsibility: "Removes a selected product.",
      },
      {
        state: "totalCarts",
        responsibility: "Calculates the total quantity of cart items.",
      },
      {
        state: "totalAmount",
        responsibility: "Calculates the subtotal of all cart items.",
      },
      {
        state: "totalShipping",
        responsibility: "Calculates the shipping fee.",
      },
      {
        state: "payment",
        responsibility:
          "Calculates the payment value based on the current cart calculation.",
      },
      {
        state: "clearCart",
        responsibility: "Clears all cart items.",
      },
    ],
  },
  edgecases: {
    desc: "These scenarios cover unexpected conditions that may affect the checkout process and user experience.",
    cases: [
      {
        title: "Add Duplicate Product",
        desc: "Increase the existing product quantity instead of creating a duplicate.",
      },
      {
        title: "Decrease Quantity",
        desc: "Reduce the selected product quantity by one.",
      },
      {
        title: "Quantity Reaches Zero",
        desc: "Automatically remove the product from the cart.",
      },
      {
        title: "Remove Cart Item",
        desc: "Remove only the selected product without affecting other items.",
      },
      {
        title: "Empty Cart",
        desc: "Display an empty cart message and hide or disable checkout access.",
      },
      {
        title: "Checkout with Empty Cart",
        desc: "Prevent navigation to Checkout Flow.",
      },
      {
        title: "Refresh Browser Tab",
        desc: "Restore cart data from sessionStorage.",
      },
      {
        title: "Invalid Stored Data",
        desc: "Handle invalid sessionStorage data without breaking the cart interface.",
      },
      {
        title: "Multiple Cart Items",
        desc: "Calculate item count and payment totals correctly across all products.",
      },
      {
        title: "Clear Cart",
        desc: "Remove all cart items and update the cart summary.",
      },
    ],
  },
};
