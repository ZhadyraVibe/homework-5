import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const visibleProducts = query === ''
    ? products
    : products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-slate-900">Каталог</h2>
      <SearchForm onSearch={setQuery} />
      {status !== 'ready' && <RequestState status={status} />}
      {status === 'ready' && visibleProducts.length === 0 && (
        <p className="rounded-xl bg-white p-6 text-center text-slate-600 shadow-sm">Ничего не найдено</p>
      )}
      {status === 'ready' && visibleProducts.length > 0 && (
        <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}
