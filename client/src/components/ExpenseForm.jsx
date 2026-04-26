import { useState } from "react";
import API from "../services/api";

export default function ExpenseForm({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: ""
  });

  const submit = async () => {
    if (!form.amount || !form.category) return;

    await API.post("/expenses", form);

    // ✅ Clear fields
    setForm({
      amount: "",
      category: "",
      description: ""
    });

    refresh();
  };

  return (
    <div className="card">
      <h3 className="mb-3 dark:text-white">Add Expense</h3>

      <input
        className="input"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Category"
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <button onClick={submit} className="btn-gradient w-full">
        Add
      </button>
    </div>
  );
}