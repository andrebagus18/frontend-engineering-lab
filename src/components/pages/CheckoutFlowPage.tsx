import { ArrowLeft } from "lucide-react";
import { useNavigate, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import ShippingForm from "../features/checkout-flow/components/ShippingForm";
import PaymentMethod from "../features/checkout-flow/components/PaymentMethod";
import OrderSummary from "../features/checkout-flow/components/OrderSummary";
import NavHeader from "../molecules/NavHeader";
import Documentation from "../documentation/Documentation";
import type {
  Payment,
  PaymentErrors,
  Shipping,
  ShippingErrors,
} from "../features/checkout-flow/types/checkout.types";
import { useCarts } from "../features/shopping-cart/hooks/useCarts";
import CheckoutModal from "../features/checkout-flow/components/CheckoutModal";
import SuccessModal from "../features/checkout-flow/components/SuccessModal";
import {
  isValidEmail,
  isValidPostalCode,
} from "../features/checkout-flow/utils/helper";
import { isValidPhoneNumber } from "libphonenumber-js";
import { showAlert } from "../utils/alert";
import { checkoutData } from "../features/checkout-flow/documentation/documentation.data";

function CheckoutFlowPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<Shipping>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [errors, setErrors] = useState<ShippingErrors>({});
  const [paymentMethod, setPaymentMethod] = useState<Payment | "">("");
  const [paymentErrors, setPaymentErrors] = useState<PaymentErrors>("");
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const { carts, totalCarts, totalAmount, totalShipping, payment, clearCart } =
    useCarts();
  useEffect(() => {
    if (carts.length === 0) {
      navigate("/shopping-cart");
    }
  }, [carts.length, navigate]);
  const handleCheckout = () => {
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
    if (hasErrors) return;

    if (paymentMethod === "") {
      setPaymentErrors("Please select a payment method");
      return;
    }
    setPaymentErrors("");

    if (!Number.isFinite(payment) || payment <= 0) {
      showAlert({
        icon: "error",
        title: "Invalid Order",
        text: "Your payment total is invalid",
      });
      return;
    }

    setCheckoutModal(true);
  };
  const handleContinueShopping = () => {
    clearCart();
    navigate("/shopping-cart");
  };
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
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4 mb-10">
        {/* Header */}
        <div className="relative flex justify-between">
          <NavHeader />
          <button
            onClick={() => navigate("/shopping-cart")}
            className="absolute right-0 top-0 mb-5 flex items-center gap-2 text-sm text-slate-300 transition hover:text-blue-500 cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to Shopping Cart
          </button>
        </div>
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-3">
          {/* Left Column */}
          <div className="min-w-0 overflow-y-scroll h-120 scrollbar-none scroll-smooth scroll-pt-4">
            <ShippingForm
              form={form}
              setForm={setForm}
              errors={errors}
              setErrors={setErrors}
            />
            <PaymentMethod
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              paymentErrors={paymentErrors}
              setPaymentErrors={setPaymentErrors}
            />
          </div>
          <OrderSummary
            carts={carts}
            totalCarts={totalCarts}
            totalAmount={totalAmount}
            totalShipping={totalShipping}
            payment={payment}
            onCheckout={handleCheckout}
          />

          <CheckoutModal
            carts={carts}
            payment={payment}
            checkoutModal={checkoutModal}
            onClose={() => setCheckoutModal(false)}
            onOpen={() => setSuccessModal(true)}
          />
          <SuccessModal
            successModal={successModal}
            onClose={() => {
              setSuccessModal(false);
              setCheckoutModal(false);
              handleContinueShopping();
            }}
          />
        </div>
        <Documentation
          tabActive={tabActive}
          setTabActive={setTabActive}
          sections={sections}
          sectionCode={sectionCode}
          data={checkoutData}
        />
      </div>
    </div>
  );
}

export default CheckoutFlowPage;
