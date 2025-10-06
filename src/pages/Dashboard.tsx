import React from 'react';

const Dashboard = () => {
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
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Descrição</th>
                    <th>Categoria</th>
                    <th>Tipo</th>
                    <th>Valor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>01/10/2025</td>
                    <td>Salário Mensal</td>
                    <td>Receita</td>
                    <td>Entrada</td>
                    <td style={{ color: 'var(--primary-green)' }}>+ R$ 5.000,00</td>
                  </tr>
                  <tr>
                    <td>05/10/2025</td>
                    <td>Aluguel</td>
                    <td>Moradia</td>
                    <td>Saída</td>
                    <td style={{ color: 'var(--danger-red)' }}>- R$ 1.500,00</td>
                  </tr>
                  <tr>
                    <td>07/10/2025</td>
                    <td>Supermercado</td>
                    <td>Alimentação</td>
                    <td>Saída</td>
                    <td style={{ color: 'var(--danger-red)' }}>- R$ 700,00</td>
                  </tr>
                  <tr>
                    <td>10/10/2025</td>
                    <td>Transporte</td>
                    <td>Transporte</td>
                    <td>Saída</td>
                    <td style={{ color: 'var(--danger-red)' }}>- R$ 200,00</td>
                  </tr>
                  <tr>
                    <td>12/10/2025</td>
                    <td>Freelance</td>
                    <td>Receita Extra</td>
                    <td>Entrada</td>
                    <td style={{ color: 'var(--primary-green)' }}>+ R$ 1.000,00</td>
                  </tr>
                </tbody>
              </table>
            </div>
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