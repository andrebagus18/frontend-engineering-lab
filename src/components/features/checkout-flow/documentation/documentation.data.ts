import type { DocumentationData } from "../../../documentation/types/documentation.types";

export const checkoutData: DocumentationData = {
  overview: {
    desc: "Checkout Flow is the next step after Shopping Cart. Users complete their shipping details, choose a payment method, and review their order before confirming the purchase.",
    keyConcepts: [
      {
        title: "Shipping Information",
        desc: "Collects customer details and delivery address through controlled inputs.",
      },
      {
        title: "Form Validation",
        desc: "Checks required fields, email format, Indonesian phone numbers, and postal code format.",
      },
      {
        title: "Payment Method",
        desc: "Allows users to select Cash or Wallet as their payment option.",
      },
      {
        title: "Order Summary",
        desc: "Displays selected products, quantities, subtotal, shipping fee, and total payment.",
      },
      {
        title: "Order Confirmation",
        desc: "Presents order details in a modal before the user confirms payment.",
      },
      {
        title: "Cart Management",
        desc: "Clears cart data and navigates users back to Shopping Cart after successful checkout.",
      },
    ],
    mainFeatures: [
      "✓ Controlled shipping form inputs.",
      "✓ Email, phone number, and postal code validation.",
      "✓ Cash and Wallet payment selection.",
      "✓ Dynamic order summary.",
      "✓ Order detail confirmation modal.",
      "✓ Payment success modal.",
      "✓ Cart reset and navigation after checkout.",
    ],
  },
  howitworks: {
    desc: "The checkout process follows a sequence of steps, starting from Shopping Cart and ending with a successful purchase confirmation.",
    steps: [
      {
        step: 1,
        title: "Shopping Cart",
        desc: "Users review their selected products and click Continue to Checkout.",
      },
      {
        step: 2,
        title: "Shipping Information",
        desc: "Users provide their full name, email, phone number, street address, city, and postal code.",
      },
      {
        step: 3,
        title: "Payment Method",
        desc: "Users select one of the available payment options: Cash or Wallet.",
      },
      {
        step: 4,
        title: "Order Summary",
        desc: "The sidebar displays cart items, quantities, subtotal, shipping fee, and total payment.",
      },
      {
        step: 5,
        title: "Checkout Validation",
        desc: "The application validates shipping information and payment selection. Invalid data triggers a warning alert.",
      },
      {
        step: 6,
        title: "Order Detail Modal",
        desc: "After successful validation, users review their order details and click Pay.",
      },
      {
        step: 7,
        title: "Success Modal",
        desc: "The application displays a successful checkout confirmation. Users can then choose Continue Shopping.",
      },
    ],
    rules: [
      { field: "Full Name", validation: "Required" },
      { field: "Email", validation: "Valid email format" },
      { field: "Phone", validation: "Valid Indonesian phone format" },
      { field: "Address", validation: "Required" },
      { field: "City", validation: "Required" },
      { field: "Postal Code", validation: "Exactly 5 numeric digits" },
      { field: "Payment", validation: "Cash or Wallet required" },
    ],
  },
  dataflow: {
    desc: "Checkout data is managed by the parent page and passed to child components through props. Validation helpers handle format checking, while modal components manage the confirmation experience.",
    flows: [
      { title: "Shopping Cart", desc: "Products and quantities" },
      {
        title: "CheckoutFlowPage",
        desc: "Parent component and state management",
      },
      { title: "ShippingForm", desc: "Shipping data and errors" },
      { title: "PaymentMethod", desc: "Selected payment option" },
      {
        title: "Validation Helpers",
        desc: "Email, phone, and postal code checks",
      },
      { title: "OrderSummary", desc: "Cart items and payment calculation" },
      { title: "CheckoutModal", desc: "Order detail review and Pay action" },
      { title: "SuccessModal", desc: "Checkout success confirmation" },
      {
        title: "Clear Cart & Navigate",
        desc: "Reset cart and return to Shopping Cart",
      },
    ],
    stateRespon: [
      { state: "form", responsibility: "Stores shipping information." },
      {
        state: "errors",
        responsibility: "Stores shipping validation messages.",
      },
      {
        state: "paymentMethod",
        responsibility: "Stores selected payment method.",
      },
      {
        state: "paymentErrors",
        responsibility: "Stores payment validation messages.",
      },
      {
        state: "isCheckoutOpen",
        responsibility: "Controls order detail modal visibility.",
      },
      {
        state: "isSuccessOpen",
        responsibility: "Controls success modal visibility.",
      },
      {
        state: "carts",
        responsibility: "Stores selected products and quantities.",
      },
    ],
  },
  edgecases: {
    desc: "These scenarios cover unexpected conditions that may affect the checkout process and user experience.",
    cases: [
      {
        title: "Empty Shopping Cart",
        desc: "Prevent checkout when no products are available in the cart.",
      },
      {
        title: "Missing Shipping Information",
        desc: "Display validation messages for empty required fields.",
      },
      {
        title: "Invalid Email or Phone Number",
        desc: "Reject values that do not match the required formats.",
      },
      {
        title: "Invalid Postal Code",
        desc: "Reject non-numeric or incorrectly sized postal codes.",
      },
      {
        title: "No Payment Method Selected",
        desc: "Prevent checkout and show a warning message.",
      },
      {
        title: "User Closes Order Modal",
        desc: "Return to checkout without clearing the cart.",
      },
      {
        title: "Multiple Checkout Clicks",
        desc: "Prevent repeated actions or duplicate confirmation flows.",
      },
      {
        title: "Continue Shopping",
        desc: "Clear cart data and navigate back to Shopping Cart after success.",
      },
    ],
  },
};
