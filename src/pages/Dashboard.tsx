import React, { useEffect, useState } from 'react';
import ListTrasactions from '../components/transactions/List';
import { getTrasactions } from '../services/trasactions';
import { getCategories } from '../services/categories';


const Dashboard = () => {

  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState([]);
  const [categoryMap, setCategoryMap] = useState(new Map());

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch transactions
        const transactionsResponse = await getTrasactions();
        const transactionsData = transactionsResponse.transactions || [];
        setTransactions(transactionsData);

        // Fetch categories
        const categoriesResponse = await getCategories();
        setCategories(categoriesResponse);

        // Create category map
        const map = new Map();
        categoriesResponse.forEach((category: { id: number; name: string; category_type: string }) => {
          map.set(category.id, { name: category.name, type: category.category_type });
        });
        setCategoryMap(map);

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchDashboardData();
  }, []);

  

  return (
    <div className="p-4">
      <div className="card shadow-lg p-4 p-md-5" style={{ maxWidth: '1200px', width: '100%', borderRadius: '1rem' }}>
        <h1 className="h3 mb-3 fw-bold text-dark text-center">Dashboard</h1>
        <p className="text-muted text-center mb-4">Visão geral das suas finanças</p>

        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-header">Receitas Totais</div>
              <div className="card-body">
                <h5 className="card-title">R$ 5.000,00</h5>
                <p className="card-text">Mês atual</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-danger mb-3">
              <div className="card-header">Despesas Totais</div>
              <div className="card-body">
                <h5 className="card-title">R$ 2.500,00</h5>
                <p className="card-text">Mês atual</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-header">Saldo Atual</div>
              <div className="card-body">
                <h5 className="card-title">R$ 2.500,00</h5>
                <p className="card-text">Disponível</p>
              </div>
            </div>
          </div>
        </div>

        {/* Seção de Gráficos */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="card mb-3">
              <div className="card-header">Gráfico de Pizza por Categoria</div>
              <div className="card-body" style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' }}>
                <p className="text-muted">Placeholder para Gráfico de Pizza</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card mb-3">
              <div className="card-header">Gráfico de Barras por Mês</div>
              <div className="card-body" style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' }}>
                <p className="text-muted">Placeholder para Gráfico de Barras</p>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico Detalhado */}
        <div className="card mb-4">
          <div className="card-header">Histórico Detalhado</div>
          <div className="card-body">
            <ListTrasactions 
              transactions={transactions}
              categoryMap={categoryMap}
            /> 
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-success btn-lg me-2">Adicionar Receita</button>
          <button className="btn btn-danger btn-lg">Adicionar Despesa</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;