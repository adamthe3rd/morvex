import {
  IoChevronBack,
  IoHeartOutline,
  IoShareSocialOutline,
  IoStar,
} from "react-icons/io5"

import hoodieBlack from "./assets/hoodie-black.png"

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-gray-900">

      {/* ===== IMAGE SECTION ===== */}
      <div className="relative bg-[#ECECEC] px-6 pt-6 pb-5">
        <button className="absolute top-4 left-4">
          <IoChevronBack size={22} />
        </button>

        <button className="absolute top-4 right-4">
          <IoHeartOutline size={22} />
        </button>

        <div className="aspect-[4/5] w-full flex items-center justify-center">
          <img
            src={hoodieBlack}
            alt="Black Hoodie"
            className="max-h-full max-w-full object-contain"
            draggable="false"
          />
        </div>

        <div className="flex justify-center gap-2 mt-4">
          <span className="w-2 h-2 bg-gray-900 rounded-full" />
          <span className="w-2 h-2 bg-gray-400 rounded-full" />
          <span className="w-2 h-2 bg-gray-400 rounded-full" />
        </div>
      </div>

      {/* ===== DETAILS ===== */}
      <div className="bg-white px-6 py-7 rounded-t-3xl -mt-6">
        <p className="text-xs tracking-widest text-gray-500 uppercase">
          Morvex Collection
        </p>

        <div className="flex justify-between items-start mt-2">
          <h1 className="text-2xl font-semibold leading-tight">
            Black Hoodie
          </h1>
          <span className="text-xl font-semibold">$0.00</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3 text-yellow-500">
          <IoStar /><IoStar /><IoStar /><IoStar />
          <IoStar className="text-gray-300" />
          <span className="text-gray-400 text-sm ml-1">(4.5)</span>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 my-6" />

        {/* Quantity + Share */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full border border-gray-300 text-lg">
              −
            </button>
            <span className="font-medium">1</span>
            <button className="w-9 h-9 rounded-full border border-gray-300 text-lg">
              +
            </button>
          </div>

          <button className="ml-auto text-gray-600">
            <IoShareSocialOutline size={22} />
          </button>
        </div>

        {/* Description */}
        <div className="mt-7">
          <h3 className="font-medium mb-2">Description</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Premium black hoodie crafted from soft, durable fabric with a
            relaxed modern fit for everyday comfort and style.
          </p>
        </div>

        {/* Size */}
        <div className="mt-7">
          <h3 className="font-medium mb-3">Size</h3>
          <div className="flex gap-3">
            {["S", "M", "L", "XL", "XXL"].map(size => (
              <button
                key={size}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== ADD TO CART ===== */}
      <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-gray-200">
        <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-semibold tracking-wide">
          ADD TO CART
        </button>
      </div>
    </div>
  )
}
