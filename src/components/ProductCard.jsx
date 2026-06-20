import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ id, name, image, price }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      image,
      price,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
      <img
        src={image}
        alt={name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold text-[#1E3A5F] mb-2">
          {name}
        </h3>

        <p className="text-[#C8A97E] text-lg font-bold mb-4">
          ₹{price}
        </p>

        <button
          onClick={handleAddToCart}
          className="w-full bg-[#1E3A5F] text-white py-2 rounded-lg font-medium transition-all duration-300 hover:bg-[#C8A97E] hover:text-[#1E3A5F]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;