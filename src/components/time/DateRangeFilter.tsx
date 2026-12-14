'use client'

import { useState } from 'react'

export default function DateRangeFilter({
  fromMonth, toMonth,
}: {
  fromMonth: string
  toMonth: string
}) {
  const [from, setFrom] = useState(fromMonth)
  const [to, setTo] = useState(toMonth)

  function apply() {
    // Parte de la URL actual (no de un <form> aislado) para no pisar los
    // demás filtros (empresa/proyecto) que ya estén aplicados.
    const url = new URL(window.location.href)
    url.searchParams.set('from', from)
    url.searchParams.set('to', to)
    window.location.href = url.toString()
  }

  return (
    <div className="flex flex-wrap gap-2 items-end">
      <div>
        <label className="block text-xs text-gray-500 mb-1">Desde</label>
        <input
          type="month"
          value={from}
          onChange={e => setFrom(e.target.value)}
          className="input py-1.5 text-sm w-auto"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-500 mb-1">Hasta</label>
        <input
          type="month"
          value={to}
          onChange={e => setTo(e.target.value)}
          className="input py-1.5 text-sm w-auto"
        />
      </div>
      <button type="button" onClick={apply} className="btn-secondary py-1.5 text-sm">Filtrar</button>
    </div>
  )
}
