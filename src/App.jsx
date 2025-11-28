import React, { useState, useEffect } from 'react'
import Pagination from './Pagination'
import Login from './Login'

export default function App() {
  const [students, setStudents] = useState([])
  const [page, setPage] = useState(1)
  const [view, setView] = useState('pagination')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((r) => r.json())
      .then((data) => setStudents(data))
  }, [])

  return (
    <div className="container">
      <header>
        <h1>Student Records</h1>
        <div className="nav">
          <button onClick={() => setView('pagination')}>Students</button>
          <button onClick={() => setView('login')}>Login</button>
        </div>
      </header>

      <main>
        {view === 'pagination' ? (
          <Pagination students={students} page={page} setPage={setPage} perPage={10} />
        ) : (
          <Login />
        )}
      </main>
    </div>
  )
}