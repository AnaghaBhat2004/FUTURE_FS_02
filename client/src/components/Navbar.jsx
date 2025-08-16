import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { count } = useContext(CartContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get("q") || "");
  }, [location.search]);

  const onSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(location.search);
    if (query) params.set("q", query); else params.delete("q");
    navigate({ pathname: "/", search: params.toString() });
  };

  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
        <Link to="/" className="font-extrabold text-xl">MiniStore</Link>
        <form onSubmit={onSearch} className="flex-1">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full border rounded-lg px-3 py-2"
          />
        </form>
        <Link to="/cart" className="relative font-medium">
          Cart
          <span className="absolute -top-2 -right-3 text-xs bg-blue-600 text-white rounded-full px-2">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
