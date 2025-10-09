interface ListProps {
  transactions: Array<{
    id: number;
    date: string;
    description: string;
    category_id: number;
    amout: string;
  }>;
  categoryMap: Map<number, { name: string; type: string }>;
}

export default function ListTransactions( { transactions, categoryMap }: ListProps) {
  return (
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
          {transactions.map((t) => {
            if (!t) return null; // Skip rendering if transaction is null or undefined
            const category = categoryMap.get(t.category_id);
            const categoryName = category?.name || 'N/A';
            const rawCategoryType = category?.type || 'N/A';
            const displayCategoryType = rawCategoryType.toLowerCase() === 'income' ? 'Renda' : 'Despesa';
            const isIncome = rawCategoryType.toLowerCase() === 'income';

            return (
              <tr key={t.id}>
                <td>{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                <td>{t.description}</td>
                <td>{categoryName}</td>
                <td>{displayCategoryType}</td>
                <td
                  style={{
                    color: isIncome
                      ? 'var(--primary-green)'
                      : 'var(--danger-red)',
                  }}
                >
                  {isIncome
                    ? `+ R$ ${parseFloat(t.amout).toFixed(2)}`
                    : `- R$ ${parseFloat(t.amout).toFixed(2)}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )
}