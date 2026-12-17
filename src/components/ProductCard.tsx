import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-white p-4 shadow-sm">
      <h3 className="break-words text-lg font-semibold text-slate-900">{product.title}</h3>
      <p className="mt-1 text-sm text-slate-500">Категория: {product.category}</p>
      <p className="mt-2 text-xl font-bold text-indigo-700">{product.price}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <Link
          className="rounded-lg border border-indigo-600 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
          to={`/products/${product.id}`}
        >
          Подробнее
        </Link>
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
      </div>
    </article>
  )
}
