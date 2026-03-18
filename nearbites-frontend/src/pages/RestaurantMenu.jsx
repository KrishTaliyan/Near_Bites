import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../utils/api"

export default function RestaurantMenu() {
  const { id } = useParams()
  const [menu, setMenu] = useState([])

  useEffect(() => {
    api.get(`/menu/restaurant/${id}`)
      .then(res => setMenu(res.data))
      .catch(err => console.log(err))
  }, [id])

  const addToCart = async (item) => {
    const token = localStorage.getItem("token")

    await api.post(
      "/cart/add",
      {
        foodId: item._id,
        quantity: 1
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    alert("Added to cart")
  }

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-8">
        Menu
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {menu.map(item => (
          <div
            key={item._id}
            className="bg-white p-6 rounded-2xl shadow-md"
          >
            <h2 className="text-lg font-bold">
              {item.name}
            </h2>

            <p className="text-gray-600 mt-2">
              {item.description}
            </p>

            <div className="flex justify-between items-center mt-4">
              <span className="text-green-600 font-bold">
                ₹{item.price}
              </span>

              <button
                onClick={() => addToCart(item)}
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}