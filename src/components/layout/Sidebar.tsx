import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const { pathname } = location;

  return (
    <div className="card shadow-sm m-3" style={{ width: '280px', borderRadius: '0.5rem' }}>
      <div className="card-body d-flex flex-column p-3">
        <Link to="/dashboard" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none">
          <span className="fs-4">Menu</span>
        </Link>
        <hr />
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
            <Link to="/dashboard" className={`nav-link ${pathname === '/dashboard' ? 'active' : 'text-dark'}`} aria-current="page">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/contas" className={`nav-link ${pathname.startsWith('/contas') ? 'active' : 'text-dark'}`}>
              Contas
            </Link>
          </li>
          <li>
            <Link to="/payment_methods" className={`nav-link ${pathname.startsWith('/payment_methods') ? 'active' : 'text-dark'}`}>
              Tipo de Pagamento
            </Link>
          </li>
          <li>
            <Link to="/categorias" className={`nav-link ${pathname.startsWith('/categorias') ? 'active' : 'text-dark'}`}>
              Categorias
            </Link>
          </li>
          <li>
            <Link to="#" className="nav-link text-dark">
              Relatórios
            </Link>
          </li>
        </ul>
        <hr />
        {/* Placeholder for user info at the bottom of the sidebar if needed */}
      </div>
    </div>
  );
};

export default Sidebar;