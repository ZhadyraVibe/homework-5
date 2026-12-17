import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Маршрут не найден</h2>
      <p className="mt-2 text-slate-600">Такой страницы в приложении нет.</p>
      <Link className="mt-4 inline-block text-indigo-700 underline" to="/">Перейти в каталог</Link>
    </section>
  )
}
