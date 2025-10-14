import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteAccount, getAccounts } from "../../services/accounts";

interface Account {
  id: number;
  name: string;
}

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getAccounts();
        setAccounts(data.accounts);
      } catch (err) {
        setError("Falha ao buscar contas.");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);


  const handleEdit = (id: number) => {
    navigate(`/contas/editar/${id}`);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAccount(id);
      setAccounts(accounts.filter((account) => account.id !== id));
    } catch (error) {
      console.error("Erro ao excluir conta:", error);
    }
  };

  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: "1200px", width: "100%", borderRadius: "1rem" }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4">Minhas Contas</h2>
          <Link to="/contas/nova" className="btn btn-primary">
            Nova Conta
          </Link>
        </div>

        {loading && <p>Carregando...</p>}
        {error && <p className="text-danger">{error}</p>}

        {!loading && !error && (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="thead-dark">
                <tr>
                  <th>#</th>
                  <th>Nome</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((account) => (
                  <tr key={account.id}>
                    <th scope="row">{account.id}</th>
                    <td>{account.name}</td>
                    <td className="text-end">
                      <button
                        onClick={() => handleEdit(account.id)}
                        type="button"
                        className="btn btn-sm btn-outline-primary me-2"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(account.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
                {accounts.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center">
                      Nenhuma conta encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

