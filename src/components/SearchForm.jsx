import React from 'react'
import { FiSearch, FiX } from "react-icons/fi";

export const SearchForm = ({SearchText, setSearchText, handleSearch}) => {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className="group relative w-full sm:w-80 lg:w-96"
    >
      {/* glow on focus */}
      <div className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-40" />

      <div className="relative flex items-center rounded-full bg-white ring-1 ring-slate-200 shadow-sm transition-all duration-300 group-hover:ring-slate-300 group-focus-within:ring-2 group-focus-within:ring-fuchsia-500">
        <FiSearch className="ml-4 size-5 shrink-0 text-slate-400 transition-colors group-focus-within:text-fuchsia-600" />

        <input
          type="search"
          name="q"
          value={SearchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Keresés a termékek között…"
          className="peer w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none [&::-webkit-search-cancel-button]:hidden"
        />

        <button
          type="button"
          aria-label="Törlés"
          onClick={() => setSearchText('')}
          className="mr-1 grid size-8 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 peer-placeholder-shown:hidden"
        >
          <FiX className="size-4" />
        </button>

        <button
            onClick={() => handleSearch()}
          type="submit"
          className="mr-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-fuchsia-600 active:scale-95"
        >
          Keresés
        </button>
      </div>
    </form>
  )
}
