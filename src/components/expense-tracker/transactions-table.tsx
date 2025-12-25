import { useGlobalState } from "@/contexts/global-state.js";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table.js";
import { Button } from "../ui/button.js";
import { toast } from "sonner";
import { Trash } from "lucide-react";
import { cn } from "@/lib/utils.js";

export const TransactionsTable = () => {
  const { state, dispatch } = useGlobalState();

  const handleDelete = (id: number) => {
    dispatch({
      type: "DeleteTransaction",
      payload: { id },
    });

    toast.success("Transaction deleted sucessfully");
  };

  return (
    <section className="px-2 py-4 space-y-4 border-t">
      <div className="text-xl font-bold">Transactions</div>
      <Table>
        <TableHeader className="font-bold">
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {state?.transactions &&
            state.transactions.map((t) => (
              <TableRow key={t.id}>
                <TableCell>{t.name}</TableCell>
                <TableCell>Rs {t.amount}</TableCell>
                <TableCell
                  className={cn(
                    "border-r-4",
                    t.type === "expense" ? "border-red-500" : "border-green-500"
                  )}
                >
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(t.id)}
                  >
                    <Trash />
                    <span className="hidden sm:inline">Delete</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </section>
  );
};
