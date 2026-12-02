import React from 'react'
import { Link } from 'react-router'
import { FiArrowUpRight } from "react-icons/fi";

export const CategoryCard = ({ id, name, thumbnail }) => {

    const handleImageError = (e) => {
        e.currentTarget.onerror = null
        e.currentTarget.src = '/noImage.jpg'
    }

    return (
        <Link
            to={`/products/${id}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 shadow-sm ring-1 ring-slate-900/5 hover:shadow-xl hover:shadow-fuchsia-500/10 transition-shadow duration-300"
        >
            <img
                className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                src={thumbnail}
                alt={name}
                onError={handleImageError}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-fuchsia-300">Kategória</p>
                    <h2 className="mt-1 text-2xl font-bold capitalize text-white">{name}</h2>
                </div>
                <span className="grid place-items-center size-11 shrink-0 rounded-full bg-white/90 text-slate-900 backdrop-blur transition-all duration-300 group-hover:bg-fuchsia-500 group-hover:text-white group-hover:rotate-45">
                    <FiArrowUpRight className="size-5" />
                </span>
            </div>
        </Link>
    )
}
