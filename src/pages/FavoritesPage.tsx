import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-slate-900">Избранное</h2>
      {status !== 'ready' && <RequestState status={status} />}
      {status === 'ready' && favoriteProducts.length === 0 && (
        <p className="rounded-xl bg-white p-6 text-center text-slate-600 shadow-sm">В избранном пока ничего нет</p>
      )}
      {status === 'ready' && favoriteProducts.length > 0 && (
        <ProductList products={favoriteProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}
