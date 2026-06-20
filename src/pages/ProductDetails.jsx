import { useParams } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Luxury Sofa",
    price: 49999,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    category: "Living Room",
    height: "90 cm",
    width: "210 cm",
    material: "Premium Leather",
    weight: "45 kg",
    description: "A luxurious leather sofa designed for comfort and elegance."
  },
  {
    id: 2,
    name: "Designer Chair",
    price: 14999,
    image: "https://plus.unsplash.com/premium_photo-1705169612410-50d9576035f7?q=80&w=1170&auto=format&fit=crop",
    category: "Furniture",
    height: "95 cm",
    width: "60 cm",
    material: "Solid Wood + Fabric",
    weight: "12 kg",
    description: "A modern designer chair crafted with premium wood and soft fabric."
  },
  {
    id: 3,
    name: "Modern Dining Table",
    price: 35999,
    image: "https://images.unsplash.com/photo-1730104231026-46e3cf7c3141?q=80&w=1332&auto=format&fit=crop",
    category: "Dining",
    height: "75 cm",
    width: "180 cm",
    material: "Engineered Wood + Steel",
    weight: "38 kg",
    description: "A sleek and modern dining table perfect for family gatherings."
  },
  {
    id: 4,
    name: "Elegant Floor Lamp",
    price: 8999,
    image: "https://plus.unsplash.com/premium_photo-1724094573989-43740dbd88f5?w=600&auto=format&fit=crop&q=60",
    category: "Lighting",
    height: "160 cm",
    width: "35 cm",
    material: "Metal + Linen Shade",
    weight: "6 kg",
    description: "A stylish floor lamp that adds warmth and elegance to any room."
  },
  {
    id: 5,
    name: "Luxury Bed",
    price: 64999,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1170&auto=format&fit=crop",
    category: "Bedroom",
    height: "120 cm",
    width: "200 cm",
    material: "Solid Wood + Premium Fabric",
    weight: "55 kg",
    description: "A premium king-size bed designed for maximum comfort and durability."
  },
  {
    id: 6,
    name: "Decor Wall Mirror",
    price: 6999,
    image: "https://plus.unsplash.com/premium_photo-1681980018817-b36ab8848616?q=80&w=1171&auto=format&fit=crop",
    category: "Decor",
    height: "80 cm",
    width: "60 cm",
    material: "Glass + Wooden Frame",
    weight: "5 kg",
    description: "A beautifully crafted wall mirror that enhances any interior space."
  }
];

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="text-center text-red-500">Product not found</h2>;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8 grid md:grid-cols-2 gap-10">
        
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg"
        />

        <div>
          <h1 className="text-4xl font-bold text-[#2F2F2F]">{product.name}</h1>
          <p className="text-2xl text-[#C8A97E] font-semibold mt-3">
            ₹{product.price.toLocaleString()}
          </p>

          <p className="mt-4 text-gray-600">{product.description}</p>

          <div className="mt-6 space-y-2">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Height:</strong> {product.height}</p>
            <p><strong>Width:</strong> {product.width}</p>
            <p><strong>Material:</strong> {product.material}</p>
            <p><strong>Weight:</strong> {product.weight}</p>
          </div>

          <button className="mt-6 bg-[#C8A97E] text-white px-6 py-3 rounded-lg hover:bg-[#b89568]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
