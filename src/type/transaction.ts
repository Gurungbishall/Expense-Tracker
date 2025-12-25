export type Transaction = {
  id: number;
  type: "expense" | "budget";
  name: string;
  amount: number;
};
