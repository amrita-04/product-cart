import React from "react";

function ProductCard({ name, price, inStock }) {
  return (
    <div className="w-80 bg-gray-100 rounded-2xl p-6 shadow-[10px_10px_25px_#c3c7cc,-10px_-10px_25px_#ffffff] transition duration-300 hover:-translate-y-2">
      
      {/* Image Placeholder */}
      <div className="bg-gray-300 rounded-2xl h-44 flex items-center justify-center mb-5">
        <div className="w-28 h-28 bg-gray-400 rounded-2xl"></div>
      </div>

      <h2 className="text-2xl font-semibold mb-2 text-gray-800">
        {name}
      </h2>

      <p className="text-xl font-bold mb-4 text-gray-900">
        ${price}
      </p>

      <span
        className={`px-4 py-2 rounded-full text-sm font-medium ${
          inStock
            ? "bg-green-200 text-green-800"
            : "bg-red-200 text-red-800"
        }`}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;
