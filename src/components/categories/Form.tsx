import React, { useState } from 'react';

interface FormProps {
  initialData?: { name: string; category_type: string };
  onSubmit: (data: { name: string; category_type: string }) => void;
  onCancel: () => void;
}

export default function Form({ initialData = { name: '', category_type: '' }, onSubmit, onCancel }: FormProps) {
  const [form, setForm] = useState({ 
    name: initialData.name || '',
    category_type: initialData.category_type || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name.trim() || !form.category_type) {
      alert('Por favor, preencha todos os campos');
      return;
    }
    
    onSubmit(form);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Nome <span className="text-danger">*</span>
        </label>
        <input 
          type="text" 
          className="form-control" 
          id="name" 
          value={form.name} 
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="category_type" className="form-label">
          Tipo <span className="text-danger">*</span>
        </label>
        <select 
          className="form-select" 
          id="category_type" 
          value={form.category_type} 
          onChange={handleChange}
          required
        >
          <option value="">Selecione</option>
          <option value="expense">Despesa</option>
          <option value="income">Renda</option>
        </select>
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">Salvar</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
