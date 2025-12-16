import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../reducer/slice/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold mb-4">Cart Items:</h2>

      {items.length === 0 && (
        <p className="text-sm  border border-gray-200 rounded-lg p-4 text-gray-600 mb-2">
          No items in cart.
        </p>
      )}

      {items.length > 0 && (
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-14 h-14 object-contain rounded"
                />
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-sm text-emerald-700 font-semibold">
                    ${item.price}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-xs sm:text-sm px-3 py-1.5 rounded-md border border-red-500 text-red-600 hover:bg-red-50 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartPage;
