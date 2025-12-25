import { Balance } from "./balance.js";
import { ExpenseAndBudget } from "./expense-and-budget.js";
import { Information } from "./information.js";
import { InsertForm } from "./inset-form.js";
import { Title } from "./title.js";
import { TransactionsTable } from "./transactions-table.js";

export const ExpenseTracker = () => {
  return (
    <section className="w-full sm:w-1/2 flex flex-col gap-1 rounded-md border">
      <Title />
      <Balance />
      <InsertForm />
      <ExpenseAndBudget />
      <Information />
      <TransactionsTable />
    </section>
  );
};
