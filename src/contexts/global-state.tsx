import type { Transaction } from "@/type/transaction.js";
import {
  createContext,
  useReducer,
  type ReactNode,
  type Dispatch,
  useContext,
} from "react";

type State = {
  isFormVisible: boolean;
  transactions: Transaction[] | null;
  budgetAmount: number;
};

type Action =
  | { type: "FormVisible" }
  | { type: "FormNotVisible" }
  | {
      type: "AddTransaction";
      payload: Transaction;
    }
  | {
      type: "DeleteTransaction";
      payload: { id: number };
    }
  | {
      type: "AddBudget";
      payload: number;
    };

const initialState: State = {
  isFormVisible: false,
  transactions: null,
  budgetAmount: 0,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FormVisible":
      return { ...state, isFormVisible: true };
    case "FormNotVisible":
      return { ...state, isFormVisible: false };
    case "AddTransaction": {
      const amountChange =
        action.payload.type === "budget" ? action.payload.amount : 0;

      return {
        ...state,
        transactions: [...(state.transactions ?? []), action.payload],
        budgetAmount: state.budgetAmount + amountChange,
      };
    }
    case "DeleteTransaction":
      return {
        ...state,
        transactions: (state.transactions ?? []).filter(
          (t) => t.id !== action.payload.id
        ),
      };
    case "AddBudget":
      return { ...state, budgetAmount: action.payload };
    default:
      return state;
  }
}

export const GlobalStateContext = createContext<{
  state: State;
  dispatch: Dispatch<Action>;
} | null>(null);

export const GlobalStateProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GlobalStateContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export function useGlobalState() {
  const context = useContext(GlobalStateContext);

  if (!context)
    throw new Error("Balance must be used within GlobalStateProvider");

  return context;
}
