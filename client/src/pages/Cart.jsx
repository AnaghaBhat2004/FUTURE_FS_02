import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, addToCart, decreaseQty, removeFromCart, clearCart, total } = useContext(CartContext);
  const nav = useNavigate();

  if (!cart.length) {
    return (
      <div className="text-center">
        <p className="mb-4">Your cart is empty.</p>
        <Link to="/" className="underline">Go shopping →</Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow p-4 flex gap-4 items-center">
            <img src={item.image} alt={item.title} className="h-20 w-20 object-contain" />
            <div className="flex-1">
              <p className="font-medium line-clamp-1">{item.title}</p>
              <p className="text-sm text-gray-500">${item.price} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => decreaseQty(item.id)} className="border rounded px-2">-</button>
              <span>{item.qty}</span>
              <button onClick={() => addToCart(item)} className="border rounded px-2">+</button>
            </div>
            <div className="w-24 text-right font-semibold">${(item.price * item.qty).toFixed(2)}</div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-600">Remove</button>
          </div>
        ))}
        <button onClick={clearCart} className="text-sm underline">Clear cart</button>
      </div>
      <aside className="bg-white rounded-xl shadow p-4 h-fit">
        <h3 className="font-bold mb-2">Order Summary</h3>
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-4 text-sm text-gray-500">
          <span>Estimated Tax (0%)</span>
          <span>$0.00</span>
        </div>
        <div className="flex justify-between font-bold text-lg mb-4">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          onClick={() => nav("/checkout")}
          className="bg-green-600 text-white rounded-lg px-4 py-2 w-full"
        >
          Checkout
        </button>
      </aside>
    </div>
  );
}
