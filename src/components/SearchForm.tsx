import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query === '') {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="rounded-xl bg-white p-4 shadow-sm" onSubmit={handleSubmit} noValidate>
      <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="search">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Например, mascara"
          aria-invalid={error !== ''}
          aria-describedby={error ? 'search-error' : undefined}
        />
        <button
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
          type="submit"
        >
          Найти
        </button>
      </div>
      {error && (
        <p id="search-error" className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
