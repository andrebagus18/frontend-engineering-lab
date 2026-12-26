export const contentCodeExample = [
  {
    path: "/shopping-cart",
    sectionCode: [
      {
        title: "Add Product to Cart",
        description:
          "Add a selected product to the cart. If the product already exists, increase its quantity instead of adding a duplicate item.",
        code: `const addToCart = (product: Product): void => {
          const productCart = carts.find((item) => item.id === product.id);
          if (productCart) {
            setCarts((prev) => {
              return prev.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              );
            });
          } else {
            return setCarts((prev) => [...prev, { ...product, quantity: 1 }]);
          }
        };`,
        language: "tsx",
      },
      {
        title: "Update Cart Quantity",
        description:
          "Increase or decrease product quantities using array mapping while automatically removing items when their quantity reaches zero.",
        code: `const increase = (product: Product): void => {
            setCarts((prev) => {
              return prev.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              );
            });
          };
        
          const decrease = (product: Product): void => {
            setCarts((prev) => {
              return prev
                .map((item) =>
                  item.id === product.id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item,
                )
                .filter((item) => item.quantity > 0);
            });
          };`,
        language: "tsx",
      },
      {
        title: "Calculate Cart Summary",
        description:
          "Calculate the total number of items and payment amount dynamically using the reduce array method.",
        code: ` const totalCarts = carts.reduce((total, item) => total + item.quantity, 0);`,
      },
      {
        title: "Persist Cart Data",
        description:
          "Synchronize cart state with sessionStorage to preserve cart information during the current browser tab session.",
        code: `const [carts, setCarts] = useState<CartItem[]>(() => {
            const savedCarts = sessionStorage.getItem("carts");
            return savedCarts ? JSON.parse(savedCarts) : [];
          });`,
        language: "tsx",
      },
      {
        title: "Empty Cart Protection",
        description:
          "Prevent users from navigating to Checkout Flow when the shopping cart is empty by disabling checkout access and validating the cart before navigation.",
        code: `const handleChekout = () => {
            if (carts.length === 0) {
              showAlert({
                icon: "warning",
                title: "Your cart is empty",
                text: "Please add items to your shopping list.",
                confirmButtonText: "confirm",
              });
            } else {
              navigate("/checkout-flow");
            }
          };`,
        language: "tsx",
      },
    ],
  },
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
  if (!/^\\+?[0-9]*$/.test(value)) return null;
  if (value.length > 16) return null;
  return value;
}
export function isValidEmail(email: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim());
}
export function isValidPostalCode(postalCode: string): boolean {
  return /^\\d+$/.test(postalCode.trim());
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
