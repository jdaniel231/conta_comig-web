import { useState } from "react";

interface  FormPaymentMethodProps {
  initialData?: { name: string; payment_type: string };
  onSubmit: (data: { name: string; payment_type: string }) => void;
  onCancel: () => void;
}

export default function FormPaymentMethod({ initialData = { name: '', payment_type: '' }, onSubmit, onCancel }: FormPaymentMethodProps) {
  const [form, setForm] = useState({
    name: initialData.name || '',
    payment_type: initialData.payment_type || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name.trim() || !form.payment_type) {
      alert('Por favor, preencha todos os campos');
      return;
    }
    
    onSubmit(form);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }


  return (
    <form className="mb-3" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Nome <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className="form-control"
          id="name"
          required
          value={form.name}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="payment_type" className="form-label">
          Tipo <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          id="payment_type"
          value={form.payment_type}
          onChange={handleChange}
          required
        >
          <option value="">Selecione</option>
          <option value="credit_card">Cartão de Crédito</option>
          <option value="credit_debit">Cartão de Débito</option>
          <option value="pix">PIX</option>
          <option value="bank_transfer">Transferência Bancária</option>
          <option value="cash">Dinheiro</option>
        </select>
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          Salvar
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}