import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../services/auth';

const Navbar = () => {
  const userName = "Nome do Usuário"; // Replace with actual user name from authentication context
  const navigate = useNavigate();

  const handleLogout = async () => {
    const data = await logout();
    console.log("User logged out", data);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-custom-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Conta Comigo
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {/* Notification Bell */}
            <li className="nav-item">
              <a className="nav-link" href="#">
                <i className="bi bi-bell"></i>
                <span className="badge rounded-pill bg-danger">3</span> {/* Example notification count */}
              </a>
            </li>

            {/* User Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdownUser"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {userName}
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdownUser">
                <li>
                  <Link className="dropdown-item" to="#">
                    Perfil
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Sair
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;