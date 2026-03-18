import { useNavigate } from "react-router-dom"

export default function RestaurantCard({ restaurant }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant._id}`)}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 cursor-pointer p-6"
    >
      <h2 className="text-xl font-bold">
        {restaurant.restaurantName}
      </h2>

      <p className="text-gray-600 mt-2">
        {restaurant.description}
      </p>

      <p className="text-green-600 font-semibold mt-4">
        Min Delivery: ₹{restaurant.minimumDeliveryCharge}
      </p>
    </div>
  )
}