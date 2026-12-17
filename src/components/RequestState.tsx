import type { LoadStatus } from '../types'

interface RequestStateProps {
  status: Exclude<LoadStatus, 'ready'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p className="rounded-xl bg-white p-6 text-center text-slate-600 shadow-sm" role="status">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p className="rounded-xl border border-red-200 bg-red-50 p-6 text-center font-medium text-red-700" role="alert">
      Не удалось загрузить товары
    </p>
  )
}
