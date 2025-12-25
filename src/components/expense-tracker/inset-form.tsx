import { useGlobalState } from "@/contexts/global-state.js";
import { Button } from "../ui/button.js";
import { Input } from "../ui/input.js";
import { Label } from "../ui/label.js";
import { cn } from "@/lib/utils.js";
import { useState } from "react";
import type { Transaction } from "@/type/transaction.js";
import { toast } from "sonner";
import { PlusCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group.js";

export const InsertForm = () => {
  const { state, dispatch } = useGlobalState();

  const [transaction, setTransaction] = useState<Transaction>({
    id: 0,
    name: "",
    amount: 0,
    type: "expense",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!transaction.name.trim()) {
      toast.warning("Name cannot be empty");
      return;
    }

    if (transaction.amount === 0) {
      toast.warning("Amount cannot be zero");
      return;
    }

    const nextId =
      Math.max(0, ...(state?.transactions ?? []).map((t) => t.id)) + 1;

    const newTransaction: Transaction = {
      ...transaction,
      id: nextId,
    };

    dispatch({
      type: "AddTransaction",
      payload: newTransaction,
    });

    toast.success("Transaction added successfully");

    setTransaction({
      id: 0,
      name: "",
      amount: 0,
      type: "expense",
    });
  };

  return (
    <section
      className={cn(
        "space-y-8 overflow-hidden transition-all transition-discrete duration-300 ease-in-out",
        state.isFormVisible
          ? "py-2 px-4 opacity-100 translate-y-0"
          : "py-0 px-0 opacity-0 -translate-y-2 h-0 pointer-events-none"
      )}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={transaction.name}
            onChange={(e) =>
              setTransaction({ ...transaction, name: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Amount</Label>
          <Input
            id="amount"
            value={transaction.amount}
            onChange={(e) => {
              const value = e.target.value;
              const regex = /^\d*\.?\d*$/;

              if (regex.test(value)) {
                setTransaction({
                  ...transaction,
                  amount: Number(value || 0),
                });
              } else {
                toast.warning("Only Number is allowed");
              }
            }}
          />
        </div>

        <RadioGroup
          defaultValue="expense"
          onValueChange={(value) => {
            setTransaction({ ...transaction, type: value as "expense" | "budget" });
          }}
          className={cn(
            "flex items-center justify-center",
            "[&>div]:flex [&>div]:items-center [&>div]:gap-3"
          )}
        >
          <div>
            <RadioGroupItem value="expense" id="expense_type" />
            <Label htmlFor="expense_type">Expense</Label>
          </div>
          <div>
            <RadioGroupItem value="budget" id="budget_type" />
            <Label htmlFor="budget_type">Budget</Label>
          </div>
        </RadioGroup>

        <Button variant="success" type="submit">
          <PlusCircle />
          Add Transaction
        </Button>
      </form>
    </section>
  );
};
