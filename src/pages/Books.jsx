import React from 'react'
import { useEffect, useMemo, useState } from 'react'
import { LivrosAPI } from '../services/api'
import BookForm from '../components/BookForm'

export default function Books() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState('list') // 'list' | 'create' | 'edit' | 'view'
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')

  const load = async () => {
    setError('')
    try {
      const { data } = await LivrosAPI.list()
      setItems(Array.isArray(data) ? data : [])
    } catch (e) {
      setError('Falha ao carregar livros. Verifique o mock em http://127.0.0.1:9090/livros')
    }
  }

  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(it =>
      it.titulo?.toLowerCase().includes(q) ||
      it.autor?.toLowerCase().includes(q) ||
      String(it.ano).includes(q) ||
      it.isbn?.toLowerCase().includes(q)
    )
  }, [items, query])

  const openCreate = () => { setMode('create'); setSelected(null) }
  const openEdit   = (it) => { setMode('edit'); setSelected(it) }
  const openView   = (it) => { setMode('view'); setSelected(it) }
  const backToList = () => { setMode('list'); setSelected(null) }

  const handleSubmit = async (payload) => {
    try {
      setLoading(true)
      if (mode === 'edit' && selected?.id) {
        await LivrosAPI.update(selected.id, payload)
        alert('Livro atualizado com sucesso!')
      } else {
        await LivrosAPI.create(payload)
        alert('Livro criado com sucesso!')
      }
      await load()
      backToList()
    } catch (e) {
      const status = e?.response?.status
      const msg = e?.response?.data || e?.message
      alert(`Erro ao salvar (status ${status || 'sem status'}). Detalhes: ${JSON.stringify(msg)}`)
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Tem certeza que deseja excluir?')) return
    try {
      await LivrosAPI.remove(id)
      await load()
      alert('Livro excluído.')
    } catch (e) {
      alert('Erro ao excluir.')
    }
  }

  // ----- UI -----
  if (mode === 'create' || mode === 'edit') {
    return (
      <section className="container py-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 className="m-0">{mode === 'create' ? 'Novo Livro' : 'Editar Livro'}</h2>
          <button className="btn btn-outline-secondary" onClick={backToList}>Voltar</button>
        </div>
        <div className="card p-3">
          <BookForm
            initialData={mode === 'edit' ? selected : null}
            onSubmit={handleSubmit}
            onCancel={backToList}
            loading={loading}
          />
        </div>
      </section>
    )
  }

  if (mode === 'view' && selected) {
    return (
      <section className="container py-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 className="m-0">Detalhes do Livro</h2>
          <button className="btn btn-outline-secondary" onClick={backToList}>Voltar</button>
        </div>
        <div className="card p-3">
          <div className="row g-3">
            <div className="col-md-6"><strong>Título:</strong> {selected.titulo}</div>
            <div className="col-md-6"><strong>Autor:</strong> {selected.autor}</div>
            <div className="col-md-4"><strong>Ano:</strong> {selected.ano}</div>
            <div className="col-md-8"><strong>ISBN:</strong> {selected.isbn}</div>
            <div className="col-12">
              <button className="btn btn-warning me-2" onClick={() => openEdit(selected)}>Editar</button>
              <button className="btn btn-danger" onClick={() => remove(selected.id)}>Excluir</button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-4">
      <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <h2 className="m-0">Livros</h2>
          <span className="badge text-bg-light">{items.length}</span>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <div className="input-group">
            <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
            <input
              className="form-control"
              placeholder="Buscar por título, autor, ano, ISBN…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            <i className="bi bi-plus-lg me-1"></i>Novo Livro
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th style={{minWidth:'220px'}}>Título</th>
                <th>Autor</th>
                <th>Ano</th>
                <th>ISBN</th>
                <th className="text-end pe-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.length ? filtered.map(it => (
                <tr key={it.id}>
                  <td className="fw-semibold">{it.titulo}</td>
                  <td>{it.autor}</td>
                  <td><span className="badge bg-secondary-subtle text-dark rounded-pill">{it.ano}</span></td>
                  <td className="text-muted">{it.isbn}</td>
                  <td className="text-end d-flex gap-2 justify-content-end pe-3">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => openView(it)}>
                      <i className="bi bi-eye"></i>
                    </button>
                    <button className="btn btn-sm btn-warning" onClick={() => openEdit(it)}>
                      <i className="bi bi-pencil-square"></i>
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(it.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="py-5 text-center text-muted">Nenhum livro cadastrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
