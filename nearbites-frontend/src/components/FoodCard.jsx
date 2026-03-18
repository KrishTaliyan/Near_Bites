export default function FoodCard({ item, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
        <p className="text-gray-600 text-sm mb-3">{item.description}</p>

        <div className="flex justify-between items-center">
          <span className="text-green-600 font-bold text-lg">
            ₹{item.price}
          </span>

          <button
            onClick={() => addToCart(item)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}