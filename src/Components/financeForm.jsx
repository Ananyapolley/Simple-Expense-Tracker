import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../Store/expenseSlice";

export default function FinanceForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(
    () => new Date().toISOString().split("T")[0],
  );

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    dispatch(addItem({ title, amount, type, date }));
    setTitle("");
    setAmount("");
  };

  const inputClass =
    "px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400";

  return (
    <form onSubmit={submit} className="grid md:grid-cols-5 gap-3 mb-6">
      <input
        className={inputClass}
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        className={inputClass}
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        className={inputClass}
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input
        type="date"
        className={inputClass}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold">
        Add
      </button>
    </form>
  );
}
