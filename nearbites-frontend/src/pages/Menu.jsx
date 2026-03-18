import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const Menu = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const fetchMenu = async () => {
      const res = await api.get(`/menu/${restaurantId}`);
      setMenuItems(res.data);
    };
    fetchMenu();
  }, [restaurantId]);

  const addToCart = async (menuItemId) => {
    await api.post("/cart/add", {
      menuItemId,
      quantity: 1,
    });

    alert("Added to cart");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      
      <div className="flex justify-between items-center px-8 py-5 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-green-400">Menu 🍽</h1>
        <button
          onClick={() => navigate("/cart")}
          className="bg-green-500 px-4 py-2 rounded-lg"
        >
          Cart 🛒
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 p-8">
        {menuItems.map((item) => (
          <div
            key={item._id}
            className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
          >
            <h3 className="text-lg font-semibold mb-2">
              {item.name}
            </h3>

            <p className="text-gray-400 text-sm mb-4">
              {item.description}
            </p>

            <p className="text-green-400 font-bold mb-4">
              ₹ {item.price}
            </p>

            <button
              onClick={() => addToCart(item._id)}
              className="w-full bg-green-500 py-2 rounded-lg hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;