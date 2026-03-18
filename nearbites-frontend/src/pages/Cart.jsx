import { useEffect, useState } from "react"
import api from "../utils/api"

export default function Cart() {
  const [cart, setCart] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")

    api.get("/cart", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setCart(res.data))
    .catch(err => console.log(err))
  }, [])

  if (!cart) return <div className="p-10">Loading...</div>

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div className="bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold mb-6">
          Your Cart
        </h1>

        {cart.items.map(item => (
          <div
            key={item.foodId}
            className="flex justify-between border-b py-4"
          >
            <div>
              <h2 className="font-semibold">
                {item.name}
              </h2>
              <p className="text-gray-500">
                ₹{item.price} x {item.quantity}
              </p>
            </div>

            <span className="font-bold">
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}

        <div className="flex justify-between mt-6 font-bold text-lg">
          <span>Total</span>
          <span>₹{cart.totalAmount}</span>
        </div>
      </div>
    </div>
  )
}