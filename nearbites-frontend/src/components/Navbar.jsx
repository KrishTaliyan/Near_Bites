import { Link, useNavigate } from "react-router-dom"
// import { useState } from "react"

export default function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <nav className="bg-[#0f172a] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        <Link to="/" className="text-2xl font-bold text-green-400">
          NearBites
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-green-400 transition">
            Home
          </Link>
          <Link to="/menu" className="hover:text-green-400 transition">
            Menu
          </Link>
          <Link to="/cart" className="hover:text-green-400 transition">
            Cart
          </Link>

          {user ? (
            <>
              <span className="text-sm text-gray-300">
                Hi, {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}