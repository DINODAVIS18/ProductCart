import React from "react";

const ProductCard = ({ product, addToCart }) => {
  const handleClick = () => {
    addToCart(product);
  };

  return (
    <div className="flex flex-col border my-2 border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition">
      <div className="relative w-full h-40 flex items-center justify-center bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-full object-contain"
        />

        <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-gray-200 text-black uppercase tracking-wide">
          {product.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 px-3 py-3 gap-2">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <p className="text-xs text-gray-500 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-base font-semibold text-emerald-700">
            ${product.price}
          </span>
          <button
            onClick={handleClick}
            className="text-xs sm:text-sm px-3 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 transition"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
