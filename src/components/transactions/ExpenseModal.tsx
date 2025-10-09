import React, { useState } from 'react';
import { createTransaction } from '../../services/transactions';
import {NumericFormat} from 'react-number-format';


export default function ExpenseModal({ initialData = {}, onSubimit, onCancel, categories = [], accountId = null }) {
  const [form, setForm] = useState({
    amout: initialData.amout || '',
    date: initialData.date || '',
    description: initialData.description || '',
    category_id: initialData.category_id || '',
    account_id: initialData.account_id || accountId,
  });

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...form,
      amout: parseFloat(form.amout)
    };
    await createTransaction(data);
    onSubimit();
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <h5 className="modal-title">Nova Despesa</h5>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Descrição <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="description"
                className="form-control"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="amout" className="form-label">
                Valor (R$) <span className="text-danger">*</span>
              </label>
              <NumericFormat
                id="amout"
                className="form-control"
                value={form.amout || ''} // evita undefined
                thousandSeparator="."
                decimalSeparator=","
                prefix="R$ "
                decimalScale={2}
                fixedDecimalScale
                allowNegative={false}
                onValueChange={(values) => {
                  const { value } = values; // valor numérico sem formatação
                  setForm({ ...form, amout: value });
                }}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="date" className="form-label">
                Data <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                id="date"
                className="form-control"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="category_id" className="form-label">
                Categoria <span className="text-danger">*</span>
              </label>
              <select
                id="category_id"
                className="form-select"
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                required
              >
                <option value="">Selecione</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn btn-primary">
              Salvar
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
