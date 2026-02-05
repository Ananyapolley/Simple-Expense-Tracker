import { useSelector } from "react-redux";
const BalanceSheet = () => {
  const items = useSelector((state) => state.finance.items);

  const income = items
    .filter((i) => i.type === "income")
    .reduce((sum, i) => sum + i.amount, 0);

  const expense = items
    .filter((i) => i.type === "expense")
    .reduce((sum, i) => sum + i.amount, 0);

  const balance = income - expense;

  return (
    <div>
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        💰 Expense Tracker Pro
      </h1>

      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="bg-emerald-400 rounded-xl p-4">
          <p className="text-sm">Income</p>
          <p className="text-xl font-bold text-emerald-900">₹{income}</p>
        </div>
        <div className="bg-red-400 rounded-xl p-4">
          <p className="text-sm">Expenses</p>
          <p className="text-xl font-bold text-red-900">₹{expense}</p>
        </div>
        <div className="bg-indigo-400 rounded-xl p-4">
          <p className="text-sm">Balance</p>
          <p className="text-xl font-bold text-indigo-900">₹{balance}</p>
        </div>
      </div>
    </div>
  );
};

export default BalanceSheet;
