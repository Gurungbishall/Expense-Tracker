import type { Transaction } from "@/type/transaction.js";

export const getTransactionStats = (
  type: Transaction["type"],
  transactions: Transaction[]
) => {
  const filteredTransactions = transactions.filter(
    (transaction) => transaction.type === type
  );

  const count = filteredTransactions.length;

  const totalAmount = filteredTransactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  return {
    count,
    totalAmount,
  };
};
