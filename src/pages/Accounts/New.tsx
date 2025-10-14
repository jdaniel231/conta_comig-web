import { useNavigate } from "react-router-dom";
import FormAccounts from "../../components/accounts/FormAccounts";
import { createAccount } from "../../services/accounts";

export default function AccountsNew() {

  const navigate = useNavigate();

  const handleCancel = () => {
    navigate('/accounts');
  };

  const handleSubmit = async (data)=> {
    try {
      const response = await createAccount(data.name);
      console.log(response);
      navigate('/contas');
    } catch (error) {
      console.error('Erro ao criar conta:', error);
    }
  };

  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: "1200px", width: "100%", borderRadius: "1rem" }}
      >
        <h2 className="h4">Nova Conta</h2>
        <FormAccounts 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
        
      </div>
    </div>
  );
}