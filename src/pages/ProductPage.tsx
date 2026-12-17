import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'ready') return <RequestState status={status} />

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Товар не найден</h2>
        <Link className="mt-4 inline-block text-indigo-700 underline" to="/">Вернуться в каталог</Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="break-words text-2xl font-bold text-slate-900">{product.title}</h2>
      <p className="mt-2 text-slate-500">Категория: {product.category}</p>
      <p className="mt-2 text-2xl font-bold text-indigo-700">{product.price}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          className={isFavorite
            ? 'rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700'
            : 'rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200'}
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
        <Link className="rounded-lg px-3 py-2 text-sm font-medium text-indigo-700 underline" to="/">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}
