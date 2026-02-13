import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-300 to-gray-400 flex justify-center items-center p-10">
      
      <div className="flex gap-10 flex-wrap justify-center">

        <ProductCard
          name="Wireless Headphones"
          price="129.99"
          inStock={true}
        />

        <ProductCard
          name="Mechanical Keyboard"
          price="89.99"
          inStock={false}
        />

        <ProductCard
          name="Smart Watch"
          price="199.99"
          inStock={true}
        />

      </div>
    </div>
  );
}

export default App;
