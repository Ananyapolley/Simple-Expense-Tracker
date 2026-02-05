import { useSelector, useDispatch } from "react-redux";
import { deleteItem, updateItem } from "../Store/expenseSlice";
import { useState } from "react";

export default function FinanceList() {
  const items = useSelector((state) => state.finance.items);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editAmount, setEditAmount] = useState("");

  if (!items.length)
    return <p className="text-center text-gray-500">No records yet</p>;

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex justify-between items-center bg-pink-200 rounded-xl p-4 shadow"
        >
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-gray-500">
              {item.type} • {item.date}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {editId === item.id ? (
              <input
                type="number"
                className="w-24 px-2 py-1 border rounded"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                onBlur={() => {
                  dispatch(updateItem({ ...item, amount: Number(editAmount) }));
                  setEditId(null);
                }}
              />
            ) : (
              <span
                className={`font-bold ${item.type === "income" ? "text-emerald-900" : "text-red-900"}`}
              >
                ₹{item.amount}
              </span>
            )}

            <button
              onClick={() => {
                setEditId(item.id);
                setEditAmount(item.amount);
              }}
              className="text-indigo-600"
            >
              ✏️
            </button>
            <button
              onClick={() => dispatch(deleteItem(item.id))}
              className="text-red-900"
            >
              ✕
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
