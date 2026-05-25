import React from "react";

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto px-4">
        {/* Green Success Header - Only Visible Part */}
        <div className="bg-green-600 text-white py-12 text-center rounded-lg shadow-lg">
          <div className="text-8xl mb-6">✅</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Payment Successful!
          </h1>
          <p className="text-xl md:text-2xl opacity-90">
            Thank you for your payment. Your transaction has been completed successfully.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;