import { ArrowLeft } from "lucide-react";
import CheckoutSteps from "../features/checkout-flow/components/CheckoutSteps";
import ShippingForm from "../features/checkout-flow/components/ShippingForm";
import PaymentMethod from "../features/checkout-flow/components/PaymentMethod";
import OrderSummary from "../features/checkout-flow/components/OrderSummary";
import NavHeader from "../molecules/NavHeader";

function CheckoutFlowPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-6">
      {/* Header */}
      <NavHeader />
      <div>
        <button className="mb-5 flex items-center gap-2 text-sm text-gray-500 transition hover:text-violet-600">
          <ArrowLeft size={16} />
          Back to Shopping Cart
        </button>

        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        <p className="mt-1 text-sm text-gray-500">
          Complete your order by providing the information below.
        </p>
      </div>

      {/* Checkout Steps */}
      <CheckoutSteps />

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Shipping Information */}
          <ShippingForm />

          {/* Payment Method */}
          <PaymentMethod />
        </div>

        {/* Right Column: Order Summary */}
        <OrderSummary />
      </div>
    </div>
  );
}

export default CheckoutFlowPage;
