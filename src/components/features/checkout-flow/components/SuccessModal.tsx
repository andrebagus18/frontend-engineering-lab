type SuccessModalProps = {
  successModal: boolean;
  onClose: () => void;
};

function SuccessModal({ successModal, onClose }: SuccessModalProps) {
  if (!successModal) return null;
  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
        {/* Success Icon */}
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Success Message */}
        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          Payment Successful!
        </h2>
        <p className="mb-6 text-sm text-gray-500">
          Your order has been placed successfully. Thank you for your purchase!
        </p>

        {/* Order Information */}
        <div className="mb-6 rounded-xl bg-gray-50 p-4 text-left">
          <div className="mb-3 flex justify-between">
            <span className="text-sm text-gray-500">Order ID</span>
            <span className="text-sm font-semibold">#ORD-20261209</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Payment Status</span>
            <span className="text-sm font-semibold text-green-600">
              Paid Success
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 focus:outline-0 cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;
