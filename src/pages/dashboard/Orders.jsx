import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Orders() {
  const { orders } = useContext(CartContext);

  if (orders.length === 0) {
    return <h2 className="text-center text-gray-600">No orders placed yet.</h2>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>
      {orders.map((order) => (
        <div key={order.id} className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Order #{order.id}</h2>
          <ul className="space-y-4">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-6 border-b pb-4"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-20 object-cover rounded-lg"
                />

                {/* Product Info */}
                <div className="flex-1">
                  <span className="block font-semibold text-lg">
                    {item.name} (x{item.quantity})
                  </span>
                  <span className="text-[#C8A97E] font-bold">
                    ₹{item.price.toLocaleString()}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* Order Total */}
          <p className="mt-4 font-bold text-[#2F2F2F]">
            Total: ₹{order.total.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
