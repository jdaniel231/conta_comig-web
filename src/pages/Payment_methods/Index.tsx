import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deletePaymentMethod, getPaymentMethods } from "../../services/payment_method";

interface PaymentMethod {
  id: number;
  name: string;
  payment_type: string;
}

export default function PaymentMethods() {

  const [payment_methods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        const data = await getPaymentMethods();
        console.log(data);
        setPaymentMethods(data);
      } catch (err) {
        setError("Falha ao buscar métodos de pagamento.");
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentMethods();
  }, []);

  const handleEdit = (id: number) => {
    navigate(`/payment_methods/editar/${id}`);
  };

  const handleDelete = async (id: number) => {
    try {
      await deletePaymentMethod(id);
      setPaymentMethods(payment_methods.filter((payment_method) => payment_method.id !== id));
    } catch (error) {
      console.error('Erro ao excluir método de pagamento:', error);
    }
  };

  const paymentTypes: Record<string, string> = {
    credit_card: "Cartão de Crédito",
    credit_debit: "Cartão de Débito",
    pix: "PIX",
    bank_transfer: "Transferência Bancária",
    cash: "Dinheiro",
  };

  
  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4">Tipo de Pagamento</h2>
          <Link to="/payment_methods/nova" className="btn btn-primary">
            Novo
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
                  <th>Tipo</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {payment_methods.map((payment_method) => (
                  <tr key={payment_method.id}>
                    <th scope="row">{payment_method.id}</th>
                    <td>{payment_method.name}</td>
                    <td>
                      {paymentTypes[
                        payment_method.payment_type.toLowerCase()
                      ] || "Outro"}
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEdit(payment_method.id)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(payment_method.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
                {payment_methods.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center">
                      Nenhum método de pagamento encontrado.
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