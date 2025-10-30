export default function Home() {
  return (
    <header className="hero py-5">
      <div className="container py-4">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-6">
            <div className="glass p-4 p-lg-5">
              <h1 className="display-5 fw-bold mb-3">Gerenciador de Livros</h1>
              <p className="lead text-secondary">CRUD completo, responsivo e pronto para o Tech Challenge.</p>
              <div className="d-flex gap-2">
                <a href="/livros" className="btn btn-brand btn-lg text-white">
                  <i className="bi bi-journal-plus me-2"></i>Ir para Livros
                </a>
                <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/" target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-lg">
                  <i className="bi bi-bootstrap me-2"></i>Bootstrap Docs
                </a>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="card-soft p-4 bg-white">
              <div className="row g-3">
                <div className="col-4"><div className="ratio ratio-1x1 rounded-4 bg-light d-flex align-items-center justify-content-center"><i className="bi bi-grid fs-2 text-secondary"></i></div></div>
                <div className="col-4"><div className="ratio ratio-1x1 rounded-4 bg-light d-flex align-items-center justify-content-center"><i className="bi bi-layers fs-2 text-secondary"></i></div></div>
                <div className="col-4"><div className="ratio ratio-1x1 rounded-4 bg-light d-flex align-items-center justify-content-center"><i className="bi bi-phone fs-2 text-secondary"></i></div></div>
              </div>
              <small className="text-muted d-block mt-3">Design limpo com utilitários do Bootstrap e leves toques de CSS custom.</small>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
