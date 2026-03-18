import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/home"
        element={<ProtectedRoute><Home /></ProtectedRoute>}
      />

      <Route
        path="/menu/:restaurantId"
        element={<ProtectedRoute><Menu /></ProtectedRoute>}
      />

      <Route
        path="/cart"
        element={<ProtectedRoute><Cart /></ProtectedRoute>}
      />

      <Route
        path="/dashboard"
        element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
      />
    </Routes>
  );
}

export default App;