import { useState } from 'react';
// import { ScreenName } from '../types';



export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">Conta Comigo</h1>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              isLogin ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Entrar
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              !isLogin ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Cadastrar
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Nome"
              className="w-full mb-4 px-4 py-3 border rounded-lg"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 px-4 py-3 border rounded-lg"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            className="w-full mb-6 px-4 py-3 border rounded-lg"
            required
          />
          <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold">
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>
      </div>
    </div>
  );
}
