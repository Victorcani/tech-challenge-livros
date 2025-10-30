import React from 'react'
import { useEffect, useState } from 'react'

const EMPTY = { titulo: '', autor: '', ano: '', isbn: '' }

export default function BookForm({ initialData, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(initialData ? { ...EMPTY, ...initialData } : EMPTY)
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validate = () => {
    const e = {}
    if (!form.titulo?.trim()) e.titulo = 'Informe o título'
    if (!form.autor?.trim()) e.autor = 'Informe o autor'
    if (!/^[0-9]{4}$/.test(String(form.ano))) e.ano = 'Ano com 4 dígitos'
    if (!form.isbn?.trim()) e.isbn = 'Informe o ISBN'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit?.(form)
  }

  return (
    <form className="row g-3" onSubmit={submit}>
      <div className="col-md-6">
        <label className="form-label">Título</label>
        <input
          className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
          name="titulo" value={form.titulo} onChange={handleChange} placeholder="Ex.: Clean Code"
        />
        {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
      </div>
      <div className="col-md-6">
        <label className="form-label">Autor</label>
        <input
          className={`form-control ${errors.autor ? 'is-invalid' : ''}`}
          name="autor" value={form.autor} onChange={handleChange} placeholder="Ex.: Robert C. Martin"
        />
        {errors.autor && <div className="invalid-feedback">{errors.autor}</div>}
      </div>
      <div className="col-md-4">
        <label className="form-label">Ano</label>
        <input
          type="number"
          className={`form-control ${errors.ano ? 'is-invalid' : ''}`}
          name="ano" value={form.ano} onChange={handleChange} placeholder="2008"
        />
        {errors.ano && <div className="invalid-feedback">{errors.ano}</div>}
      </div>
      <div className="col-md-8">
        <label className="form-label">ISBN</label>
        <input
          className={`form-control ${errors.isbn ? 'is-invalid' : ''}`}
          name="isbn" value={form.isbn} onChange={handleChange} placeholder="9780132350884"
        />
        {errors.isbn && <div className="invalid-feedback">{errors.isbn}</div>}
      </div>

      <div className="col-12 d-flex gap-2 justify-content-end">
        <button type="button" onClick={onCancel} className="btn btn-outline-secondary" disabled={loading}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando…' : 'Salvar'}
        </button>
      </div>
    </form>
  )
}
