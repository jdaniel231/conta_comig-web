import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login submitted:', { email, password });
      // Handle login logic
    } else {
      console.log('Register submitted:', { name, email, password });
      // Handle registration logic
    }
    // Reset form fields
    setEmail('');
    setPassword('');
    setName('');
  };

  return (
    <div className="d-flex flex-column min-vh-100 justify-content-center align-items-center p-4" style={{ background: 'linear-gradient(to bottom right, #28a745, #007bff)' }}>
      <div className="card shadow-lg p-4 p-md-5" style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem' }}>
        <div className="text-center mb-4">
          {/* Placeholder for a logo or icon */}
          <svg
            className="mx-auto mb-3"
            style={{ height: '4rem', width: '4rem', color: '#28a745' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
            ></path>
          </svg>
          <h1 className="h3 mb-3 fw-bold text-dark">Conta Comigo</h1>
          <p className="text-muted">Seu controle financeiro na palma da mão</p>
        </div>

        <ul className="nav nav-pills nav-fill mb-4 bg-light rounded-pill p-1">
          <li className="nav-item">
            <button
              className={`nav-link ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Entrar
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Cadastrar
            </button>
          </li>
        </ul>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nome Completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Endereço de Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              className="form-control"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100 btn-lg">
            {isLogin ? 'Entrar na Conta' : 'Criar Conta'}
          </button>
        </form>

        {isLogin && (
          <p className="text-center text-muted mt-3">
            Esqueceu sua senha?{' '}
            <Link to="/forgot-password" className="text-success text-decoration-none">
              Recuperar Senha
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}