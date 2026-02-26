import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const backHome = () => navigate("/");

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-[390px] bg-white min-h-screen shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4">
          <p className="text-lg font-semibold mx-auto pr-6">
            Credit / Debit card
          </p>
        </div>

        {/* Card Preview */}
        <div className="px-4">
          <div className="relative h-[190px] rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-5 overflow-hidden backdrop-blur-xl">
            {/* Mastercard Placeholder */}
            <div className="absolute top-5 right-5 flex">
              <div className="w-8 h-8 rounded-full bg-red-500"></div>
              <div className="w-8 h-8 rounded-full bg-yellow-400 -ml-3 opacity-90"></div>
            </div>

            <p className="mt-14 text-xl tracking-widest">
              {cardNumber || "0000 0000 0000 0000"}
            </p>

            <div className="flex justify-between items-end mt-8">
              <p className="uppercase text-sm">{cardName || "YOUR NAME"}</p>
              <p className="text-sm">{expiry || "MM/YY"}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-4 mt-6 space-y-4">
          {/* Card Number */}
          <div>
            <label className="text-sm font-medium">Card Number</label>
            <input
              type="text"
              maxLength="19"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Expiry & CVV */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="text-sm font-medium">Expiration Date</label>
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div className="w-1/2">
              <label className="text-sm font-medium">Security Code</label>
              <input
                type="password"
                placeholder="CVV"
                maxLength="4"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          {/* Card Holder */}
          <div>
            <label className="text-sm font-medium">Card Holder</label>
            <input
              type="text"
              placeholder="Your Name"
              value={cardName}
              onChange={(e) => setCardName(e.target.value.toUpperCase())}
              className="w-full mt-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Button */}
        <div onClick={backHome} className="px-4 mt-8">
          <button className="w-full h-[52px] bg-black text-white rounded-full font-semibold active:scale-95 transition">
            CONFIRM
          </button>
        </div>
      </div>
    </div>
  );
}

export default Payment;
