import { useNavigate } from "react-router-dom";
import FormPaymentMethod from "../../components/payment_methods/FormPaymentMethod";
import { createPaymentMethod } from "../../services/payment_method";



export default function PaymentMethodsNew() {

  const navigate = useNavigate();

  const handleCancel = () => {
    navigate('/payment_methods');
  };

  const handleSubmit = async (data) => {
    try {
      const response = await createPaymentMethod(data.name, data.payment_type);
      console.log(response);
      navigate('/payment_methods');
    } catch (error) {
      console.error('Erro ao criar método de pagamento:', error);
    }
  };


  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}
      >
      
        <h2 className="h4">Novo Tipo de Pagamento</h2>

        <FormPaymentMethod
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}