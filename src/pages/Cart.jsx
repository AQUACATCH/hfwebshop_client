import React from 'react'
import { Link } from 'react-router'
import { FiShoppingCart, FiTrash2, FiLock, FiArrowLeft, FiTruck } from "react-icons/fi";
import { CartCard } from '../components/CartCard';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { DeleteCart } from '../utils';

export const Cart = () => {
  const { cartItems, cartCount, refreshCart } = useContext(CartContext)

  const totalPrice = cartItems
    .reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)
    .toFixed(2)

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Kosár</h1>
          {cartItems.length > 0 && (
            <p className="mt-1 text-slate-500">{cartCount} termék a kosaradban</p>
          )}
        </div>

        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={ async () => {await DeleteCart().then(await refreshCart())}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-red-50 hover:text-red-600 hover:ring-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <FiTrash2 className="size-4" />
            Kosár ürítése
          </button>
        )}
      </div>

      {cartItems.length === 0 ?
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-slate-200">
          <div className="grid place-items-center size-20 rounded-full bg-fuchsia-50 text-fuchsia-600">
            <FiShoppingCart className="size-9" />
          </div>
          <h2 className="mt-6 text-xl font-semibold">A kosarad üres</h2>
          <p className="mt-2 text-slate-500">Nézz körül a termékeink között, és add hozzá a kedvenceidet!</p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center rounded-full bg-slate-900 px-6 py-3 font-medium text-white transition-colors hover:bg-fuchsia-600"
          >
            Vásárlás folytatása
          </Link>
        </div>
        :
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">

          {/* Tételek */}
          <div className="flex flex-col gap-4">
            {cartItems.map(({ product_id, brand, title, price, thumbnail, quantity }) =>
              <CartCard key={product_id} {...{ product_id, brand, title, price, thumbnail, quantity }} />
            )}

            <Link
              to="/products"
              className="inline-flex w-fit items-center gap-2 px-1 py-2 text-sm font-medium text-slate-500 transition-colors hover:text-fuchsia-600"
            >
              <FiArrowLeft className="size-4" />
              Vásárlás folytatása
            </Link>
          </div>

          {/* Összesítő */}
          <aside className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 lg:sticky lg:top-6">
            <h2 className="text-lg font-semibold">Összesítés</h2>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Részösszeg ({cartCount} db)</dt>
                <dd className="font-medium tabular-nums text-slate-900">${totalPrice}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="inline-flex items-center gap-1.5 text-slate-500">
                  <FiTruck className="size-4" />
                  Szállítás
                </dt>
                <dd className="font-medium text-emerald-600">Ingyenes</dd>
              </div>
            </dl>

            <div className="my-5 border-t border-dashed border-slate-200" />

            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-slate-900">Végösszeg</span>
              <span className="text-3xl font-bold tracking-tight tabular-nums text-slate-900">
                <span className="mr-0.5 text-base font-semibold text-slate-400">$</span>{totalPrice}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {}}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-fuchsia-600/25 transition hover:shadow-xl hover:shadow-fuchsia-600/30 hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 focus-visible:ring-offset-2"
            >
              <FiLock className="size-4" />
              Tovább a fizetéshez
            </button>
          </aside>
        </div>
      }
    </div>
  )
}
