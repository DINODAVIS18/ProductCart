import React from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
  const location = useLocation();
  const count = useSelector((state) => state.cart.items.length);

  const isActive = (path) =>
    location.pathname === path
      ? "bg-slate-700 text-white"
      : "bg-slate-900 text-gray-400";

  return (
    <nav className="bg-slate-900 z-50 py-2 text-white fixed w-full shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <span className="text-lg font-semibold tracking-wide truncate">
          List
        </span>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className={`text-sm px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800 transition ${isActive(
              "/"
            )}`}
          >
            Home
          </Link>
          <Link
            to="/cart"
            className={`text-sm px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800 transition flex items-center gap-2 ${isActive(
              "/cart"
            )}`}
          >
            <span>Cart</span>
            <span className="inline-flex items-center justify-center rounded-full bg-emerald-500 text-white text-xs px-1.5 py-0.5">
              {count}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
