import React from 'react'
import { useState } from 'react'
import { getCategories } from '../utils'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { FiArrowRight } from "react-icons/fi";
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {
    const [categories, setCategories] = useState(null)

    useEffect(() => {
        getCategories().then(setCategories)
    }, [])

    return (
        <div className="space-y-14">

            {/* Hero */}
            <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-16 sm:px-12 sm:py-24">
                <div className="absolute -top-24 -right-24 size-96 rounded-full bg-fuchsia-600/40 blur-3xl" />
                <div className="absolute -bottom-32 -left-16 size-96 rounded-full bg-violet-600/30 blur-3xl" />

                <div className="relative max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-fuchsia-200">
                        <span className="size-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
                        Új termékek érkeztek
                    </span>
                    <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
                        Fedezd fel a{' '}
                        <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                            kedvenceidet
                        </span>
                    </h1>
                    <p className="mt-4 text-lg text-slate-300">
                        Böngéssz kategóriák szerint, és találd meg pillanatok alatt, amit keresel.
                    </p>
                    <Link
                        to="/products"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-fuchsia-100 hover:gap-3"
                    >
                        Összes termék <FiArrowRight />
                    </Link>
                </div>
            </section>

            {/* Kategóriák */}
            <section>
                <div className="mb-6 flex items-end justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Kategóriák</h2>
                        <p className="mt-1 text-slate-500">Válassz egy kategóriát a termékek megtekintéséhez</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories
                        ? categories.map(obj => <CategoryCard key={obj.id} {...obj} />)
                        : Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="aspect-[4/3] rounded-3xl bg-slate-200 animate-pulse" />
                        ))
                    }
                </div>
            </section>
        </div>
    )
}
