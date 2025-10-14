import { useNavigate, useParams } from "react-router-dom";
import FormPaymentMethod from "../../components/payment_methods/FormPaymentMethod";
import { useEffect, useState } from "react";
import { getPaymentMethod, updatePaymentMethod } from "../../services/payment_method";

interface PaymentMethod {
  id: number;
  name: string;
  payment_type: string;
}

export default function PaymentMethodsEdit() {

  const { id } = useParams<{ id: string }>();
  const [payment_method, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPaymentMethod = async () => {
      if (id) {
        try {
          const data = await getPaymentMethod(Number(id));
          setPaymentMethod(data);
        } catch (error) {
          console.error("Erro ao buscar método de pagamento:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchPaymentMethod();
  }, [id]);

  const handleSubmit = async (data: { name: string; payment_type: string }) => {
    try {
      if (id) {
        const response = await updatePaymentMethod(Number(id), data.name, data.payment_type);
        console.log(response);
        navigate('/payment_methods');
      }
    } catch (error) {
      console.error('Erro ao atualizar método de pagamento:', error);
    }
  };

  const handleCancel = () => {
    navigate('/payment_methods');
  };

  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4">Editar Tipo de Pagamento</h2>
        </div>
        
          {loading && <p>Carregando...</p>} 
          {!loading && payment_method && (
            <FormPaymentMethod
              initialData={payment_method}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          )}
          {!loading && !payment_method && <p>Método de pagamento não encontrado ou erro ao carregar.</p>}        
      </div>
    </div>
  );
}