import React from 'react'
import { NavLink } from 'react-router'
import { FiShoppingCart, FiShoppingBag } from "react-icons/fi";
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const Header = () => {

  const {cartCount} = useContext(CartContext)

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive
      ? "bg-fuchsia-100 text-fuchsia-700"
      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
    }`

  const cartLinkClass = ({ isActive }) =>
    `relative grid place-items-center size-10 rounded-full transition-colors ${isActive
      ? "bg-fuchsia-600 text-white"
      : "bg-slate-900 text-white hover:bg-fuchsia-600"
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center size-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-md shadow-fuchsia-500/30 group-hover:scale-105 transition-transform">
            <FiShoppingBag className="size-5" />
          </span>
          <span className="hidden sm:block text-xl font-bold tracking-tight">
            Web<span className="text-fuchsia-600">shop</span>
          </span>
        </NavLink>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navLinkClass}>Kezdőlap</NavLink>
          <NavLink to="/products" className={navLinkClass}>Termékek</NavLink>
          <NavLink to="/cart" className={cartLinkClass} aria-label="Kosár">
            <div className="indicator relative">
              {cartCount !=0 &&<span className="indicator-item text-[0.75rem] absolute top-[-30%] right-[-30%] badge badge-secondary">{cartCount}</span>}
              <FiShoppingCart className="size-5" />
            </div>
          </NavLink>
        </nav>

      </div>
    </header>
  )
}
