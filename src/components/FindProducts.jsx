
import { IoChevronBack, IoMenu, IoHeartOutline, IoSearch } from "react-icons/io5"


import tshirt2 from "./assets/hoodie-blue.png"
import tshirt1 from "./assets/hoodie-blue.png"
import tshirt3 from "./assets/hoodie-blue.png"
import tshirt4 from "./assets/hoodie-blue.png"


const products = [
  { id: 1, name: "COLOR-BLOCK T-SHIRT", price: "$0.00", image: tshirt1 },
  { id: 2, name: "COLOR-BLOCK T-SHIRT", price: "$0.00", image: tshirt2 },
  { id: 3, name: "HOODED T-SHIRT", price: "$0.00", image: tshirt3 },
  { id: 4, name: "SHORT SLEEVE T-SHIRT", price: "$0.00", image: tshirt4 },
]

import { useState } from "react"

export default function FindProducts() {
  const [query, setQuery] = useState("")

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#F5F5F5]">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-white">
        <IoChevronBack size={22} />
        <h1 className="text-sm font-medium">Find Products</h1>
        <IoMenu size={22} />
      </div>

      {/* Search */}
      <div className="px-5 pt-4">
        <div className="flex items-center gap-2 bg-[#E6E6E6] rounded-xl px-4 py-3">
          <IoSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="T-SHIRTS"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>

        <p className="text-xs text-gray-500 mt-3">
          {filteredProducts.length} Items found
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-4 px-5 py-6">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            className="bg-[#D9D9D9] rounded-2xl p-3 relative"
          >
            {/* Favorite */}
            <button className="absolute top-3 right-3 bg-white rounded-full p-1">
              <IoHeartOutline size={16} />
            </button>

            {/* Image */}
            <div className="bg-white rounded-xl h-32 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="mt-3">
              <h2 className="text-xs font-semibold leading-tight">
                {product.name}
              </h2>
              <p className="text-xs font-medium mt-1">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
