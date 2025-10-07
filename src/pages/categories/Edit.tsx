import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCategoryById, updateCategory } from "../../services/categories";
import Form from "../../components/categories/Form";

interface ICategory {
  id: number;
  name: string;
  category_type: string;
}

export default function Edit() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<ICategory | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategory = async () => {
      if (id) {
        try {
          const data = await getCategoryById(Number(id));
          setCategory(data);
        } catch (error) {
          console.error('Erro ao buscar categoria:', error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchCategory();
  }, [id]);

  const handleCancel = () => {
    navigate('/categorias');
  };

  const handleSubmit = async (data: { name: string; category_type: string }) => {
    try {
      if (id) {
        const response = await updateCategory(Number(id), data.name, data.category_type);
        console.log(response);
        navigate('/categorias');
      }
    } catch (error) {
      console.error('Erro ao atualizar categoria:', error);
    }
  };

  return (
    <div className="p-4">
      <div className="card shadow-lg p-4 p-md-5" style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}>
        <h2 className="h4">Editar Categoria</h2>
        {loading && <p>Carregando...</p>}
        {!loading && category && (
          <Form initialData={category} onSubmit={handleSubmit} onCancel={handleCancel} />
        )}
        {!loading && !category && <p>Categoria não encontrada ou erro ao carregar.</p>}
      </div>
    </div>
  );
};