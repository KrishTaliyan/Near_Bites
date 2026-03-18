import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      <div className="flex justify-between items-center p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-green-400">
          NearBites Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="flex items-center justify-center h-[80vh]">
        <div className="bg-gray-900 p-10 rounded-2xl shadow-xl border border-gray-700 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Welcome 👋
          </h2>
          <p className="text-gray-400">
            Your NearBites app is now fully connected 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;