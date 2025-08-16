import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "", card: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.card) {
      alert("Please fill in all fields");
      return;
    }
    nav("/?order=success");
    alert(`Order placed successfully! 🎉\nThank you, ${form.name}`);
  };

  return (
    <form onSubmit={onSubmit} className="max-w-lg mx-auto bg-white rounded-xl shadow p-6 space-y-3">
      <h2 className="text-2xl font-bold mb-2">Checkout</h2>
      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="Full name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="email"
        className="border rounded px-3 py-2 w-full"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="Card (dummy)"
        value={form.card}
        onChange={(e) => setForm({ ...form, card: e.target.value })}
      />
      <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Place Order</button>
    </form>
  );
}
