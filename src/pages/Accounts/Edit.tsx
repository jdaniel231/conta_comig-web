import { useNavigate, useParams } from "react-router-dom";
import FormAccounts from "../../components/accounts/FormAccounts";
import { getAccount, updateAccount } from "../../services/accounts";
import { useEffect, useState } from "react";

interface Account {
  id: number;
  name: string;
}

export default function AccountsEdit() {
  const { id } = useParams<{ id: string }>();
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccount = async () => {
      if (id) {
        try {
          const data = await getAccount(id);
          setAccount(data);
        } catch (error) {
          console.error("Erro ao buscar conta:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchAccount();
  }, [id]);

  const handleCancel = () => {
    navigate(`/contas`);
  };

  const handleSubmit = async (data) => {
    try {
      if(id) {
      const response = await updateAccount(id, data.name);
      console.log(response);
      navigate(`/contas`);
      }
    } catch (error) {
      console.error("Erro ao atualizar conta:", error);
    }
  };

  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: "1200px", width: "100%", borderRadius: "1rem" }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4">Editar Conta</h2>
        </div>

        {loading && <p>Carregando...</p>}
        {error && <p className="text-danger">{error}</p>}

        {!loading && !error && (
          <FormAccounts
            initialData={account}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}