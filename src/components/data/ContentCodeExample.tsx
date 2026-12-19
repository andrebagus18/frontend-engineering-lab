export const contentCodeExample = [
  {
    path: "/checkout-flow",
    sectionCode: [
      {
        title: "Shipping Form State",
        description: "Manage shipping information using React state.",
        code: `const [form, setForm] = useState<Shipping>({
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          postalCode: "",
        });`,
        language: "tsx",
      },
      {
        title: "Validation Helpers",
        description:
          "Create reusable validation functions for email, phone and postal code formats.",
        code: `export function usePhoneInput(value: string): string | null {
  if (!/^\+?[0-9]*$/.test(value)) return null;
  if (value.length > 16) return null;
  return value;
}
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
export function isValidPostalCode(postalCode: string): boolean {
  return /^\d+$/.test(postalCode.trim());
}

        `,
        language: "ts",
      },
      {
        title: "Checkout Validation",
        description:
          "Validate shipping information and payment selection before proceeding to order confirmation.",
        code: `const handleCheckout = () => {
          const newErrors: ShippingErrors = {
            name: form.name.trim() ? "" : "Full name is required",
            email: isValidEmail(form.email) ? "" : "Invalid email",
            phone: isValidPhoneNumber(form.phone) ? "" : "Invalid phone number",
            address: form.address.trim() ? "" : "Address is required",
            city: form.city.trim() ? "" : "City is required",
            postalCode: isValidPostalCode(form.postalCode)
              ? ""
              : "Invalid postal code",
          };
          setErrors(newErrors);
          const hasErrors = Object.values(newErrors).some((error) => error !== "");
          if (hasErrors) {
            return;
          }
          if (paymentMethod === "") {
            setPaymentErrors("Please select a payment method");
          } else {
            setPaymentErrors("");
          }
          setCheckoutModal(true);
        };`,
        language: "tsx",
      },
      {
        title: "Continue Shopping",
        description:
          "Clear cart data and navigate users back to the Shopping Cart page after checkout.",
        code: `const handleContinueShopping = () => {
                (clearCart(),
                navigate("/shopping-cart"));
            };`,
        language: "tsx",
      },
      {
        title: "Empty Cart Protection",
        description:
          "Prevent users from accessing the Checkout Flow page when the shopping cart is empty by redirecting them back to Shopping Cart.",
        code: `useEffect(() => {
            if (carts.length === 0) {
                navigate("/shopping-cart");
            }
            }, [carts.length, navigate]);`,
        language: "tsx",
      },
    ],
  },
];
