import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow">
      <div className="flex items-center justify-center">
        <img src={product.image} alt={product.title} className="h-72 object-contain" />
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <div className="space-y-1 mb-4">
          <p className="text-2xl font-extrabold">₹{(product.price * 85).toFixed(0)}</p>
          <p className="text-sm text-gray-500">${product.price} • {product.category}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white rounded-lg px-4 py-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
