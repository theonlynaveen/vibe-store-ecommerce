import React from 'react'

const ProductCard = ({ item, addToCart }) => {
  return (
    <div className="border rounded-xl shadow-lg p-4 hover:scale-105 transition">
      <img src={item.image} className="w-full h-40 object-cover" />

      <h2 className="text-xl font-semibold mt-2">{item.name}</h2>
      <p>₹{item.price}</p>

      <button
        onClick={() => addToCart(item)}
        className="bg-black text-white w-full py-2 mt-3 rounded"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard