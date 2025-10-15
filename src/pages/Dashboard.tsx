import React, { useEffect, useState } from 'react';
import ListTransactions from '../components/transactions/List';
import { getTransactions } from '../services/transactions';
import { getCategories } from '../services/categories';
import IncomeModal from '../components/transactions/IncomeModal';
import { getAccounts } from '../services/accounts';
import ExpenseModal from '../components/transactions/ExpenseModal';
import { getPaymentMethods } from '../services/payment_method';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [incomeCategories, setIncomeCategories] = useState([]);
  const [expenseCategories, setExpenseCategories] = useState([]);
  const [categoryMap, setCategoryMap] = useState(new Map());
  const [paymentMethodMap, setPaymentMethodMap] = useState(new Map()); // <- adicionado
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  const fetchDashboardData = async () => {
    try {
      // Fetch accounts
      const accountsResponse = await getAccounts();
      setAccounts(accountsResponse?.accounts || accountsResponse || []);

      // Fetch payment methods
      const paymentMethodsResponse = await getPaymentMethods();
      // normaliza para array (API pode retornar { payment_methods: [...] } ou já um array)
      const paymentMethodsArray = Array.isArray(paymentMethodsResponse)
        ? paymentMethodsResponse
        : paymentMethodsResponse?.payment_methods || [];
      setPaymentMethods(paymentMethodsArray);

      // Fetch transactions
      const transactionsResponse = await getTransactions();
      const transactionsData = transactionsResponse?.transactions || transactionsResponse || [];
      setTransactions(transactionsData);

      // Fetch categories
      const categoriesResponse = await getCategories();
      const categoriesArray = Array.isArray(categoriesResponse)
        ? categoriesResponse
        : categoriesResponse?.categories || [];
      setCategories(categoriesArray);

      const income = categoriesArray.filter((c) => c.category_type === 'income');
      const expense = categoriesArray.filter((c) => c.category_type === 'expense');
      setIncomeCategories(income);
      setExpenseCategories(expense);

      // Create category map
      const newCategoryMap = new Map(
        categoriesArray.map((c: { id: number; name: string; category_type: string }) => [
          c.id,
          { name: c.name, type: c.category_type },
        ])
      );
      setCategoryMap(newCategoryMap);

      // Create payment method map (protegendo caso não seja array)
      const newPaymentMethodMap = new Map(
        paymentMethodsArray.map((pm: { id: number; name: string }) => [pm.id, { name: pm.name }])
      );
      setPaymentMethodMap(newPaymentMethodMap);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openIncomeModal = () => setIsIncomeModalOpen(true);
  const closeIncomeModal = () => setIsIncomeModalOpen(false);

  const handleIncomeSubmit = () => {
    closeIncomeModal();
    fetchDashboardData();
  };

  const openExpenseModal = () => setIsExpenseModalOpen(true);
  const closeExpenseModal = () => setIsExpenseModalOpen(false);

  const handleExpenseSubmit = () => {
    closeExpenseModal();
    fetchDashboardData();
  };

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
            <ListTransactions
              transactions={transactions}
              categoryMap={categoryMap}
              paymentMethodMap={paymentMethodMap}
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-success btn-lg me-2" onClick={openIncomeModal}>Adicionar Receita</button>
          <button className="btn btn-danger btn-lg" onClick={openExpenseModal}>Adicionar Despesa</button>
        </div>
      </div>

      {isIncomeModalOpen && (
        <IncomeModal
          onSubimit={handleIncomeSubmit}
          onCancel={closeIncomeModal}
          categories={incomeCategories}
          accountId={accounts[0]?.id}
        />
      )}

      {isExpenseModalOpen && (
        <ExpenseModal
          onSubimit={handleExpenseSubmit}
          onCancel={closeExpenseModal}
          categories={expenseCategories}
          accountId={accounts[0]?.id}
          payment_methods={paymentMethods}
        />
      )}
    </div>
  );
};

export default Dashboard;
