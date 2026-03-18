import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurants = async () => {
      const res = await api.get("/restaurant");
      setRestaurants(res.data);
    };
    fetchRestaurants();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      
      <div className="flex justify-between items-center px-8 py-5 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-green-400">NearBites 🍔</h1>
        <button
          onClick={() => navigate("/cart")}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
        >
          Cart 🛒
        </button>
      </div>

      <div className="text-center py-16">
        <h2 className="text-4xl font-bold mb-4">
          Discover Amazing Restaurants 🍕
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 px-8 pb-16">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant._id}
            className="bg-gray-900 p-6 rounded-2xl border border-gray-700 hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {restaurant.restaurantName}
            </h3>

            <p className="text-gray-400 text-sm mb-4">
              {restaurant.description}
            </p>

            <button
              onClick={() => navigate(`/menu/${restaurant._id}`)}
              className="w-full bg-green-500 py-2 rounded-lg hover:bg-green-600"
            >
              View Menu
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;