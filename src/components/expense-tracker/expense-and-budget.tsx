import { useGlobalState } from "@/contexts/global-state.js";
import { Label } from "../ui/label.js";

export const ExpenseAndBudget = () => {
  const { state } = useGlobalState();

  return (
    <section className="p-4 flex flex-col sm:flex-row space-y-2 sm:space-y-2 justify-between border-t">
      <div className="flex sm:flex-col justify-between  space-y-2">
        <Label htmlFor="expense">Expense</Label>
        <span>
          Rs{" "}
          {state?.transactions?.reduce((sum, tranasction) => {
            return (
              sum + (tranasction?.type === "expense" ? tranasction.amount : 0)
            );
          }, 0) || 0}
        </span>
      </div>
      <div className="flex sm:flex-col justify-between space-x-2 space-y-2">
        <Label htmlFor="budget">Budget</Label>
        <span>
          Rs{" "}
          {state?.transactions?.reduce((sum, tranasction) => {
            return (
              sum + (tranasction?.type === "budget" ? tranasction.amount : 0)
            );
          }, 0) || 0}
        </span>
      </div>
    </section>
  );
};
