import React from 'react'
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../features/cartSlice";

const Cart = () => {

  const dispatch = useDispatch();
  const cartItem = useSelector ((state) => state.cart.cartItem);
  
  if(cartItem.length === 0 ){
    return <h1 className="text-center mt-10 text-2xl text-red-600">Cart is Empty</h1>
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cartItem?.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-slate-700"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 object-contain"
            />

            <div className="flex-1">
              <h2 className="text-sm font-semibold">{item.title}</h2>
              <p className="text-green-400 font-bold">₹ {item.price}</p>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(index))}
              className="text-sm bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
            >
              Clear
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart