import React, { useState } from 'react';

interface FormAccountsProps {
  initialData?: { name: string };
  onSubmit: (data: { name: string}) => void;
  onCancel: () => void;
}

export default function FormAccounts({ initialData = { name: '' }, onSubmit, onCancel }: FormAccountsProps) {

  const [form, setForm] = useState({ name: initialData.name || '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name.trim()) {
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
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">Salvar</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
    
  );
}