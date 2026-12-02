import React from "react";
import { FiShoppingCart, FiStar } from "react-icons/fi";
import { AddCartItem } from "../utils";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";

export const ProductCard = ({ id, brand, title, price, rating, thumbnail, description, categ_name, filtered }) => {
  const {refreshCart} = useContext(CartContext)
  const handleError = (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = "/noImage.jpg"
  }

  const AddToCart = async (id) => {
    await AddCartItem(id)
    await refreshCart()
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 hover:ring-fuchsia-200">

      <div className="relative aspect-square bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <img
          className="size-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          src={thumbnail}
          alt={title}
          onError={handleError}
        />
        {rating != null && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
            <FiStar className="size-3.5 fill-amber-400 text-amber-400" />
            {Number(rating).toFixed(1)}
          </span>
        )}
        {!filtered && categ_name && (
          <span className="absolute top-3 left-3 rounded-full bg-fuchsia-600/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
            {categ_name}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        {brand && (
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">{brand}</p>
        )}
        <h2 className="font-semibold leading-snug text-slate-900 line-clamp-2">{title}</h2>
        <p className="text-sm text-slate-500 line-clamp-2">{description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-2xl font-bold tracking-tight text-slate-900">
            <span className="text-base font-semibold text-slate-400 mr-0.5">$</span>{price}
          </p>
          <button
            onClick={() => AddToCart(id)}
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-fuchsia-600 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 focus-visible:ring-offset-2"
          >
            <FiShoppingCart className="size-4" />
            Kosárba
          </button>
        </div>
      </div>
    </article>
  );
};
