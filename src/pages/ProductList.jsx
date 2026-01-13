import { useEffect, useState } from "react";
import api from "../services/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        setError("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
        <p className="text-xl font-semibold text-white animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
        Product List
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-2xl shadow-xl overflow-hidden">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">
                Product Name
              </th>
              <th className="text-left px-6 py-4 font-semibold">Price (₹)</th>
              <th className="text-left px-6 py-4 font-semibold">Stock</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p._id}
                className="border-t hover:bg-indigo-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium text-gray-800">
                  {p.name}
                </td>
                <td className="px-6 py-4 text-gray-700">₹{p.price}</td>
                <td className="px-6 py-4 text-gray-700">{p.stock}</td>
                <td className="px-6 py-4">
                  {p.stock > 0 ? (
                    <span className="inline-block px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full">
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-block px-3 py-1 text-sm font-semibold text-red-700 bg-red-100 rounded-full">
                      Out of Stock
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
