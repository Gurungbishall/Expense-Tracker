import { useGlobalState } from "@/contexts/global-state.js";
import { Button } from "../ui/button.js";
import { Plus, X } from "lucide-react";
import { getTransactionStats } from "@/utils/get-transaction-stats.js";
import { cn } from "@/lib/utils.js";

export const Balance = () => {
  const { state, dispatch } = useGlobalState();

  const { totalAmount: BudgetAmount } = getTransactionStats(
    "budget",
    state.transactions || []
  );

  const { totalAmount: ExpenseAmount } = getTransactionStats(
    "expense",
    state.transactions || []
  );

  const BalanceAmount = BudgetAmount - ExpenseAmount;

  return (
    <div className="py-2 px-4 w-full flex gap-2 items-center justify-between">
      <div
        className={cn(
          BalanceAmount === 0
            ? ""
            : BalanceAmount > 0
            ? "text-green-500"
            : "text-red-500"
        )}
      >
        <span>Balance: </span>
        <span>Rs {BalanceAmount}</span>
      </div>
      <div>
        {!state.isFormVisible && (
          <Button
            onClick={() => {
              dispatch({ type: "FormVisible" });
            }}
            variant="success"
          >
            <Plus />
            <span className="hidden sm:inline">Add</span>
          </Button>
        )}
        {state.isFormVisible && (
          <Button
            variant="destructive"
            className=""
            onClick={() => {
              dispatch({ type: "FormNotVisible" });
            }}
          >
            <X />
            <span className="hidden sm:inline">Cancel</span>
          </Button>
        )}
      </div>
    </div>
  );
};
