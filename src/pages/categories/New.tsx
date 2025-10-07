import React from 'react';
import Form from '../../components/categories/Form';
import { createCategory } from '../../services/categories';
import { useNavigate } from 'react-router-dom';

export default function New() {
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate('/categorias');
  };

  const handleSubmit = async (data) => {
    try {
      const response = await createCategory(data.name, data.category_type);
      console.log(response);
      navigate('/categorias');
    } catch (error) {
      console.error('Erro ao criar categoria:', error);
    }
  };

  return (
    <div className="p-4">
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}
      >
        <h2 className="h4">Nova Categoria</h2>
        <Form onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </div>
  );
}
