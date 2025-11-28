import React from 'react'

export default function Pagination({ students, page, setPage, perPage = 10 }) {
  const total = students.length
  const start = (page - 1) * perPage
  const current = students.slice(start, start + perPage)
  const lastPage = Math.max(1, Math.ceil(total / perPage))

  return (
    <div>
      <h2>Students</h2>
      {current.map((s) => (
        <div key={s.id}>{s.name}</div>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>Prev</button>
      <span> Page {page} of {lastPage} </span>
      <button onClick={() => setPage(page + 1)} disabled={page === lastPage}>Next</button>
    </div>
  )
}