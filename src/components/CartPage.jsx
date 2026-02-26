import { useState } from "react";
import { IoChevronBack, IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

import hoodieBlack from "../assets/hoodie.png";

export default function CartPage() {
  const navigate = useNavigate();

  /* ---------------- STATE ---------------- */
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "BLACK HOODIE",
      collection: "MORVEX COLLECTION",
      price: 0,
      qty: 1,
      image: hoodieBlack,
    },
  ]);

  /* ---------------- CART FUNCTIONS ---------------- */
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, type) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
            }
          : item,
      ),
    );
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0,
  );

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen w-full max-w-[390px] min-w-[390px] relative overflow-hidden bg-white">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4">
        <IoChevronBack
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/")}
        />
        <h1 className="text-sm font-semibold mx-auto">My Cart</h1>
      </div>

      {/* Cart Items */}
      <div className="px-4 py-4 pb-32 space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#D9D9D9] rounded-2xl p-4 flex gap-4"
          >
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
              <img
                src={item.image}
                alt={item.name}
                className="max-h-full object-contain"
              />
            </div>

            <div className="flex-1">
              <div className="flex justify-between">
                <h2 className="text-sm font-semibold">{item.name}</h2>
                <IoClose
                  size={16}
                  onClick={() => removeFromCart(item.id)}
                  className="cursor-pointer text-gray-600"
                />
              </div>

              <p className="text-xs text-gray-600">{item.collection}</p>

              <div className="flex justify-between items-center mt-3">
                <span className="font-semibold text-sm">
                  ${item.price.toFixed(2)}
                </span>

                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-1 text-sm">
                  <button onClick={() => updateQty(item.id, "dec")}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, "inc")}>+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Checkout Button */}
      <div className="absolute bottom-0 left-0 w-full px-4 py-4 bg-white">
        <button
          onClick={() => setIsCheckoutOpen(true)}
          className="w-full bg-black text-white rounded-full py-4 flex justify-between px-5 font-semibold"
        >
          <span>GO TO CHECKOUT</span>
          <span className="bg-gray-900 px-3 py-1 rounded-lg text-sm">
            ${totalPrice.toFixed(2)}
          </span>
        </button>
      </div>

      {/* ---------------- CHECKOUT SLIDE-UP ---------------- */}
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300
          ${isCheckoutOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setIsCheckoutOpen(false)}
      />

      {/* Bottom Sheet */}
      <div
        className={`absolute bottom-0 left-0 w-full bg-white rounded-t-3xl p-5
          transition-transform duration-300
          ${isCheckoutOpen ? "translate-y-0" : "translate-y-full"}
        `}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-semibold text-base">Checkout</h2>
          <IoClose
            size={20}
            className="cursor-pointer"
            onClick={() => setIsCheckoutOpen(false)}
          />
        </div>

        {/* Options */}
        <div className="space-y-6 text-sm">
          <div className="flex justify-between items-center">
            <span>Delivery</span>
            <span className="text-gray-500">Select Method ›</span>
          </div>

          <div className="flex justify-between items-center">
            <span>Payment</span>
            <span className="text-gray-500">Select Method ›</span>
          </div>

          <div className="flex justify-between items-center">
            <span>Promo Code</span>
            <span className="text-gray-500">Pick discount ›</span>
          </div>

          <div className="flex justify-between items-center font-semibold">
            <span>Total Cost</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <p className="text-[10px] text-gray-400 mt-3 mb-10">
          By placing an order you agree to our Terms and Conditions.
        </p>

        <button className="w-full mt-5 bg-black text-white rounded-full py-4 font-semibold">
          PLACE ORDER
        </button>
      </div>
    </div>
  );
}
