import BalanceSheet from "./Components/balanceSheet.jsx";
import FinanceForm from "./Components/financeForm.jsx";
import FinanceList from "./Components/financeList.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-500 via-indigo-500 to-pink-500 p-6">
      <div className="max-w-4xl mx-auto bg-orange-100 backdrop-blur rounded-2xl shadow-xl p-6">
        <BalanceSheet />
        <FinanceForm />
        <FinanceList />
      </div>
    </div>
  );
}

/*import BalanceSheet from "./Components/BalanceSheet";
import FinanceForm from "./Components/financeForm";
import FinanceList from "./Components/financeForm";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-500 via-indigo-500 to-pink-500 p-6">
      <BalanceSheet />
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6">
        <FinanceForm />
        <FinanceList />
      </div>
    </div>
  );
}*/
