import { Link, useParams } from 'react-router'
import { getCategories, getProducts, getSearchResults } from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { FiArrowLeft, FiPackage } from "react-icons/fi";
import { ProductCard } from '../components/ProductCard'
import { SearchForm } from '../components/SearchForm';


export const Products = () => {
  const { categId } = useParams()
  const [products, setProducts] = useState(null)
  const [SearchText, setSearchText] = useState('')
  const [msg, setMsg] = useState(null)
  console.log(SearchText);
  

  useEffect(() => {
    setProducts(null)
    if (categId) getProducts(categId).then(setProducts)
    else getProducts().then(setProducts)
    
  }, [categId])
  products && console.log()

  const categName =products && categId && products[0].categname || '...'

  const handleSearch= () => {
    SearchText ? setProducts(null) : getProducts().then(setProducts)
    if (SearchText) getSearchResults(SearchText).then(data => {
      setProducts(data)
      if (products.length == 0){
        setMsg('Nincs Találat')
      }
    })
  }

  return (
    <div>
      <div className="mb-8">
        {categId && (
          <Link to="/" className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-fuchsia-600 transition-colors">
            <FiArrowLeft /> Vissza a kategóriákhoz
          </Link>
        )}
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {categId
              ? <><span className="capitalize text-fuchsia-600">{categName ?? '…'}</span> <span className="text-slate-400 font-medium text-2xl">kategória termékei</span></>
              : 'Összes termék'}
          </h1>
          {products && categId ? 
            <span className="rounded-full bg-slate-200/70 px-3 py-1 text-sm font-medium text-slate-600">
              {products.length} termék
            </span> : <SearchForm {... {SearchText, setSearchText, handleSearch}}/>
          }
        </div>
      </div>

      {!products && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-3xl bg-white ring-1 ring-slate-200 overflow-hidden animate-pulse">
              <div className="aspect-square bg-slate-200" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-1/3 rounded bg-slate-200" />
                <div className="h-4 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-full rounded bg-slate-200" />
                <div className="h-8 w-1/2 rounded-full bg-slate-200 mt-6" />
              </div>
            </div>
          ))}
        </div>
      )}

      {products && products.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 py-20 text-center">
          <FiPackage className="size-12 text-slate-300" />
          <p className="mt-4 text-lg font-semibold">Nincs megjeleníthető termék</p>
          {categId && <p className="text-slate-500">Próbálj egy másik kategóriát.</p>}
        </div>
      )}

      {products && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(obj =>
            <ProductCard key={obj.id} {...obj} filtered={!!categId} />
          )}
        </div>
      )}
    </div>
  )
}
