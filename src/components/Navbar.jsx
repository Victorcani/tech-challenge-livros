import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top" style={{boxShadow:'var(--shadow)'}}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <span className="p-2 rounded-3 text-white" style={{background:'linear-gradient(90deg, var(--brand), var(--brand-2))'}}>
            <i className="bi bi-book"></i>
          </span>
          <span>Livros</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbars">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbars">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={({isActive}) => `nav-link ${isActive ? 'fw-semibold text-primary' : ''}`} to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({isActive}) => `nav-link ${isActive ? 'fw-semibold text-primary' : ''}`} to="/livros">Livros</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
