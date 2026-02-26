import { FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderFailed() {
  return (
    <div className="min-h-screen w-full bg-[#f4f1ff] flex items-center justify-center relative overflow-hidden">
      {/* Popup Card */}
      <div
        className={`w-11/12 max-w-sm bg-white rounded-3xl shadow-2xl relative z-10 transform transition-all duration-700 ease-out
          ${showPopup ? "opacity-100 scale-100" : "opacity-0 scale-75"}
          flex flex-col items-center justify-center p-6 sm:p-10
          min-h-[80vh] sm:min-h-[700px]`}
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-200 rounded-full flex items-center justify-center shadow-md">
            <FaTimes className="text-red-600 text-3xl sm:text-4xl" />
          </div>
        </div>

        {/* Text */}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 text-center">
          Oh Snap! Order Failed
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mb-8 text-center">
          Looks like something went wrong while processing your request. Try
          again now.
        </p>

        {/* Buttons */}
        <div
          to="/checkout"
          className="w-full block bg-black text-white py-3 sm:py-4 rounded-full font-semibold mb-4 text-center hover:bg-gray-900 transition text-base sm:text-lg"
        >
          TRY AGAIN
        </div>

        <div
          to="/"
          className="block text-sm sm:text-base text-gray-600 hover:text-black transition text-center"
        >
          ← Back to home
        </div>
      </div>
    </div>
  );
}
