import { ExpenseTracker } from "./components/expense-tracker/expense-tracker.js";
import { GlobalStateProvider } from "./contexts/global-state.js";

function App() {
  return (
    <GlobalStateProvider>
      <main className="flex items-center justify-center">
        <ExpenseTracker />
      </main>
    </GlobalStateProvider>
  );
}

export default App;
