import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={"/product/" + product.id}>
      <div className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition-transform hover:-translate-y-0.5 h-full flex flex-col">
        <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto mb-3" />
        <h3 className="font-semibold line-clamp-2 mb-2">{product.title}</h3>
        <div className="mt-auto">
          <p className="font-bold">₹{(product.price * 85).toFixed(0)}</p>
          <p className="text-sm text-gray-500">${product.price}</p>
        </div>
      </div>
    </Link>
  );
}
