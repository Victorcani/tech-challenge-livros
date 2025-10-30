import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Books from './pages/Books'

function Home() {
  return (
    <div className="container py-5">
      <h1 className="mb-3">Gerenciador de Livros</h1>
      <p className="lead">CRUD completo em React + Bootstrap falando com JSON Server.</p>
      <Link to="/livros" className="btn btn-primary">Ir para Livros</Link>
    </div>
  )
}

export default function App() {
  return (
    <>
      <nav className="navbar navbar-light bg-light border-bottom">
        <div className="container">
          <Link className="navbar-brand" to="/">Livros</Link>
          <div className="d-flex gap-2">
            <Link className="btn btn-outline-secondary btn-sm" to="/">Home</Link>
            <Link className="btn btn-outline-primary btn-sm" to="/livros">Livros</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/livros" element={<Books />} />
      </Routes>
    </>
  )
}
