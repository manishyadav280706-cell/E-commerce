import React from "react";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";

const Navbar = () => {

  const cartItem = useSelector((state) => state.cart.cartItem);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-sky-400 border-b-2 border-sky-400 pb-1"
      : "text-gray-300 hover:text-white transition";

  return (
    <nav className="h-16 w-full bg-slate-900 border-b border-white/10 px-10 flex items-center justify-between text-white">
      <h1 className="text-2xl font-bold text-sky-400 tracking-wide">ShopX</h1>
      <div className="flex gap-10 text-sm font font-medium">
        <NavLink to="/home" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/user" className={linkClass}>
            User
        </NavLink>
      </div>

      <div className="flex items-center gap-6">
        {/* Cart */}
        <NavLink to="/cart" className="relative cursor-pointer text-xl">
          🛒
          {cartItem.length > 0 && (
            <span className="absolute -top-2 -right-3 h-5 w-5 rounded-full bg-red-500 text-xs flex items-center justify-center">
              {cartItem.length}
            </span>
          )}
        </NavLink>

        {/* Profile */}
        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-semibold cursor-pointer">
          S
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
