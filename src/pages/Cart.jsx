import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, placeOrder } =
  useContext(CartContext);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-[#2F2F2F] mb-10">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <h2 className="text-2xl text-[#6B6B6B] mb-6">
            Your cart is empty 🛒
          </h2>

          <Link
            to="/products"
            className="bg-[#C8A97E] text-white px-6 py-3 rounded-lg hover:bg-[#b38f65] transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:flex-row items-center gap-6"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-40 h-32 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-[#2F2F2F]">
                    {item.name}
                  </h2>

                  <p className="text-[#C8A97E] font-bold mt-2">
                    ₹{item.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-[#C8A97E] text-white px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span className="font-semibold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-[#C8A97E] text-white px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Total Section */}
          <div className="mt-10 bg-white rounded-2xl shadow-md p-6 text-center">
            <h2 className="text-3xl font-bold text-[#2F2F2F]">
              Total Amount
            </h2>

            <p className="text-4xl font-bold text-[#C8A97E] mt-3">
              ₹{totalAmount.toLocaleString()}
            </p>

             <button
            onClick={placeOrder}
            className="mt-6 bg-[#C8A97E] hover:bg-[#b38f65] text-white px-8 py-3 rounded-xl transition"
          >
            ORDER NOW
          </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;