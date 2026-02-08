import React from 'react';

function Product() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl md:text-5xl">
          Product
        </h1>
        <p className="mt-4 text-gray-600">
          Explore our products on the product page.
        </p>
      </div>
    </div>
  );
}

export default Product;
