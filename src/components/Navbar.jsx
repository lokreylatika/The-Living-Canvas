import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-[#1E3A5F] shadow-lg border-b border-[#C8A97E]/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center">

        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-[#C8A97E]">
            The Living Canvas
          </h2>

          <p className="text-gray-300 text-sm tracking-wide">
            Design Beyond Walls
          </p>
        </div>
<div className="flex flex-wrap justify-center gap-1 md:gap-2 mt-4 md:mt-0">
  <Link to="/home" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Home
  </Link>
  <Link to="/about" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    About
  </Link>
  <Link to="/services" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Services
  </Link>
  <Link to="/portfolio" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Portfolio
  </Link>
  <Link to="/products" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Products
  </Link>
  <Link to="/cart" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Cart ({cartCount})
  </Link>
  <Link to="/testimonials" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Testimonials
  </Link>
  <Link to="/contact" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Contact
  </Link>
  <Link to="/dashboard" className="px-3 py-2 rounded-lg text-gray-200 hover:bg-[#2E5B8A] hover:text-white transition-all duration-300">
    Dashboard
  </Link>
</div>

      </div>
    </nav>
  );
}

export default Navbar;