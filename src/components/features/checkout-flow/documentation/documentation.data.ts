export type Overview = {
  overviewDesc: "Checkout Flow is the next step after Shopping Cart. Users complete their shipping details, choose a payment method, and review their order before confirming the purchase.";
  keyConcepts: [
    {
      title: "Shipping Information";
      desc: "Collects customer details and delivery address through controlled inputs.";
    },
    {
      title: "Form Validation";
      desc: "Checks required fields, email format, Indonesian phone numbers, and postal code format.";
    },
    {
      title: "Payment Method";
      desc: "Allows users to select Cash or Wallet as their payment option.";
    },
    {
      title: "Order Summary";
      desc: "Displays selected products, quantities, subtotal, shipping fee, and total payment.";
    },
    {
      title: "Order Confirmation";
      desc: "Presents order details in a modal before the user confirms payment.";
    },
    {
      title: "Cart Management";
      desc: "Clears cart data and navigates users back to Shopping Cart after successful checkout.";
    },
  ];
  mainFeatures: [
    "✓ Controlled shipping form inputs.",
    "✓ Email, phone number, and postal code validation.",
    "✓ Cash and Wallet payment selection.",
    "✓ Dynamic order summary.",
    "✓ Order detail confirmation modal.",
    "✓ Payment success modal.",
    "✓ Cart reset and navigation after checkout.",
  ];
};
