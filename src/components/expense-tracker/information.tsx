import { useGlobalState } from "@/contexts/global-state.js";
import { getTransactionStats } from "@/utils/get-transaction-stats.js";

export const Information = () => {
  const { state } = useGlobalState();

  if (!Array.isArray(state.transactions)) return null;

  const expenseStats = getTransactionStats("expense", state.transactions);
  const budgetStats = getTransactionStats("budget", state.transactions);

  const stats = [
    {
      label: "Total Number of Expenses:",
      value: expenseStats.count,
    },
    {
      label: "Total Number of Budgets:",
      value: budgetStats.count,
    },
  ];

  if (expenseStats.count === 0 && budgetStats.count === 0) return null;

  return (
    <section className="my-2 space-y-2">
      {expenseStats.totalAmount > budgetStats.totalAmount && (
        <div className="text-red-600 font-semibold">
          Expenses exceed the budget.
        </div>
      )}

      <div className="px-4">
        {stats.map((stat, index) => {
          if (stat.value === 0) return null;

          return (
            <div key={index} className="flex justify-between">
              <span className="font-semibold">{stat.label}</span>
              <span>{stat.value}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
