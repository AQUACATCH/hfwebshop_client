import React from 'react'
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { DeleteCartItem, PatchCartItem } from '../utils';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const CartCard = ({ product_id, brand, title, price, thumbnail, quantity = 1}) => {

  const {refreshCart} = useContext(CartContext)

  const handleError = (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = "/noImage.jpg"
  }

  const total = (Number(price) * quantity).toFixed(2)

  const DeleteItemFromCart = async (product_id) => {
    await  DeleteCartItem(product_id)
    await refreshCart()
  }
  const PatchingCartItem = async (product_id, qty) =>{
    await PatchCartItem(product_id, qty)
    await refreshCart()
  }


  return (
    <article className="group flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-slate-200 transition-shadow hover:shadow-lg hover:shadow-slate-900/5 sm:gap-5 sm:p-5">

      {/* Kép */}
      <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-2 sm:size-28">
        <img
          className="size-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          src={thumbnail}
          alt={title}
          onError={handleError}
        />
      </div>

      {/* Tartalom */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {brand && (
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">{brand}</p>
            )}
            <h3 className="mt-0.5 font-semibold leading-snug text-slate-900 line-clamp-2">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">${price} / db</p>
          </div>

          <button
            type="button"
            onClick={() => DeleteItemFromCart(product_id)}
            aria-label="Eltávolítás a kosárból"
            className="grid size-9 shrink-0 place-items-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <FiTrash2 className="size-4" />
          </button>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          {/* Mennyiség */}
          <div className="inline-flex items-center rounded-full bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => PatchingCartItem(product_id, -1)}
              disabled={quantity <= 1}
              aria-label="Mennyiség csökkentése"
              className="grid size-8 place-items-center rounded-full text-slate-600 transition hover:bg-white hover:shadow-sm disabled:pointer-events-none disabled:opacity-40"
            >
              <FiMinus className="size-4" />
            </button>
            <span className="w-9 text-center text-sm font-semibold tabular-nums">{quantity}</span>
            <button
              type="button"
              onClick={() => PatchingCartItem(product_id, 1)}
              aria-label="Mennyiség növelése"
              className="grid size-8 place-items-center rounded-full text-slate-600 transition hover:bg-white hover:shadow-sm"
            >
              <FiPlus className="size-4" />
            </button>
          </div>

          {/* Részösszeg */}
          <p className="text-xl font-bold tracking-tight text-slate-900">
            <span className="mr-0.5 text-sm font-semibold text-slate-400">$</span>{total}
          </p>
        </div>
      </div>
    </article>
  )
}
