import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
      category: "Living Room",
    },
    {
      id: 2,
      name: "Designer Chair",
      price: 14999,
      image:
      "https://plus.unsplash.com/premium_photo-1705169612410-50d9576035f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Furniture",
    },
    {
      id: 3,
      name: "Modern Dining Table",
      price: 35999,
      image:
        "https://images.unsplash.com/photo-1730104231026-46e3cf7c3141?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Dining",
    },
    {
      id: 4,
      name: "Elegant Floor Lamp",
      price: 8999,
      image:
        "https://plus.unsplash.com/premium_photo-1724094573989-43740dbd88f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGZsb29yJTIwbGFtcHxlbnwwfDB8MHx8fDA%3D",
      category: "Lighting",
    },
    {
      id: 5,
      name: "Luxury Bed",
      price: 64999,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Bedroom",
    },
    {
      id: 6,
      name: "Decor Wall Mirror",
      price: 6999,
      image:
        "https://plus.unsplash.com/premium_photo-1681980018817-b36ab8848616?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Decor",
    },
  ];
  

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-[#2F2F2F] mb-4">
          Our Products
        </h1>

        <p className="text-center text-gray-600 mb-12">
          Discover premium furniture and décor curated for elegant interiors.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <span className="text-sm text-[#C8A97E] font-semibold">
                  {product.category}
                </span>

                <h2 className="text-xl font-bold text-[#2F2F2F] mt-2">
                  {product.name}
                </h2>

                <p className="text-2xl font-semibold text-[#C8A97E] mt-3">
                  ₹{product.price.toLocaleString()}
                </p>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-[#C8A97E] text-white py-2 rounded-lg hover:bg-[#b89568]"
                  >
                    Add to Cart
                  </button>

                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 text-center border border-[#C8A97E] text-[#C8A97E] py-2 rounded-lg hover:bg-[#C8A97E] hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;