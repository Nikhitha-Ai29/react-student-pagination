import React, { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Email: ${email}\nPassword: ${password}`)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" />
      <button>Login</button>
    </form>
  )
}