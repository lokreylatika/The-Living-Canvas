import { useParams, Link } from "react-router-dom";

function PortfolioDetails() {
  const { id } = useParams();

  const projects = [
    {
  id: 1,
  title: "Luxury Living Room",
  category: "Residential",
  location: "Mumbai",
  area: "1200 sq.ft",
  duration: "45 Days",
  budget: "₹6 Lakhs",
  image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
  description:
    "A modern luxury living room featuring elegant furniture, ambient lighting, and premium finishes designed to create a warm and sophisticated atmosphere.",
  features: [
    "Custom Furniture",
    "Premium Marble Flooring",
    "Smart Lighting",
    "False Ceiling Design",
    "Space Optimization"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600"
  ],
  testimonial:
    "The team delivered exactly what we envisioned. Our living room now feels luxurious and welcoming.",
  client: "Rahul Sharma"
},
{
  id: 2,
  title: "Modern Kitchen",
  category: "Residential",
  location: "Delhi",
  area: "800 sq.ft",
  duration: "30 Days",
  budget: "₹8 Lakhs",
  image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
  description:
    "A contemporary kitchen with modular cabinetry, premium countertops, and smart storage solutions that combine style and functionality.",
  features: [
    "Modular Cabinets",
    "Granite Countertops",
    "Smart Storage",
    "LED Lighting",
    "Premium Finish"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"
  ],
  testimonial:
    "Beautifully designed kitchen with excellent use of space and modern aesthetics.",
  client: "Priya Verma"
},
{
  id: 3,
  title: "Corporate Office",
  category: "Commercial",
  location: "Bangalore",
  area: "2500 sq.ft",
  duration: "60 Days",
  budget: "₹10 Lakhs",
  image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
  description:
    "A modern office environment designed to encourage collaboration, productivity, and employee well-being.",
  features: [
    "Open Workspaces",
    "Meeting Rooms",
    "Acoustic Panels",
    "Smart Lighting",
    "Ergonomic Furniture"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600"
  ],
  testimonial:
    "Professional design and flawless execution. The office environment has significantly improved.",
  client: "ABC Technologies"
},
{
  id: 4,
  title: "Luxury Bedroom",
  category: "Residential",
  location: "Hyderabad",
  area: "950 sq.ft",
  duration: "35 Days",
  budget: "₹7 Lakhs",
  image: 
"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
  description:
    "An elegant bedroom interior featuring warm lighting, premium furnishings, and a relaxing atmosphere for ultimate comfort.",
  features: [
    "Custom Wardrobes",
    "Wooden Flooring",
    "Ambient Lighting",
    "Modern Headboard",
    "Luxury Furnishings"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=600"
  ],
  testimonial:
    "The bedroom feels like a luxury hotel suite. Exceptional design quality.",
  client: "Ananya Reddy"
},
{
  id: 5,
  title: "Restaurant Interior",
  category: "Commercial",
  location: "Pune",
  area: "1800 sq.ft",
  duration: "50 Days",
  budget: "₹12 Lakhs",
  image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
  description:
    "A stylish restaurant interior designed to enhance customer experience through elegant décor, lighting, and seating arrangements.",
  features: [
    "Designer Seating",
    "Decorative Lighting",
    "Custom Wall Finishes",
    "Efficient Layout",
    "Premium Materials"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600"
  ],
  testimonial:
    "Customers love the ambiance. The interior has become one of our biggest attractions.",
  client: "Spice Garden Restaurant"
},
{
  id: 6,
  title: "Villa Interior",
  category: "Luxury",
  location: "Goa",
  area: "4500 sq.ft",
  duration: "90 Days",
  budget: "₹12 Lakhs",
  image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200",
  description:
    "A premium villa interior project featuring bespoke furniture, luxurious finishes, and seamless indoor-outdoor living spaces.",
  features: [
    "Luxury Furniture",
    "Imported Marble",
    "Smart Home Integration",
    "Designer Lighting",
    "Custom Decor Elements"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
  ],
  testimonial:
    "An outstanding transformation that perfectly reflects luxury and comfort.",
  client: "Mehta Family"
}
  ];

  const project = projects.find((item) => item.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2]">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-500 mb-4">
            Project Not Found
          </h2>

          <Link
            to="/portfolio"
            className="bg-[#C8A97E] text-white px-6 py-3 rounded-lg"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Hero Section */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-[500px] object-cover"
          />

          <div className="p-10">
            <span className="bg-[#C8A97E]/20 text-[#C8A97E] px-4 py-2 rounded-full">
              {project.category}
            </span>

            <h1 className="text-5xl font-bold text-[#2F2F2F] mt-5">
              {project.title}
            </h1>

            {/* Project Info */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-[#FAF7F2] p-5 rounded-xl">
                <h4 className="font-semibold">Location</h4>
                <p>{project.location}</p>
              </div>

              <div className="bg-[#FAF7F2] p-5 rounded-xl">
                <h4 className="font-semibold">Area</h4>
                <p>{project.area}</p>
              </div>

              <div className="bg-[#FAF7F2] p-5 rounded-xl">
                <h4 className="font-semibold">Duration</h4>
                <p>{project.duration}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-10">
              <h2 className="text-3xl font-bold text-[#2F2F2F] mb-4">
                Project Overview
              </h2>

              <p className="text-[#6B6B6B] leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            {/* Features */}
            <div className="mt-10">
              <h2 className="text-3xl font-bold text-[#2F2F2F] mb-4">
                Key Features
              </h2>

              <ul className="grid md:grid-cols-2 gap-3 text-[#6B6B6B]">
                {project.features.map((feature, index) => (
                  <li key={index}>✔ {feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-[#2F2F2F] mb-6">
            Project Gallery
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {project.gallery.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Gallery ${index + 1}`}
                className="rounded-2xl h-72 w-full object-cover shadow-md"
              />
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold text-[#2F2F2F] mb-4">
            Client Feedback
          </h2>

          <p className="text-[#6B6B6B] italic text-lg">
            "{project.testimonial}"
          </p>

          <p className="mt-4 font-semibold text-[#C8A97E]">
            — {project.client}
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() =>
              alert(`Consultation requested for ${project.title}`)
            }
            className="bg-[#C8A97E] text-white px-10 py-4 rounded-xl text-lg hover:bg-[#b89669] transition"
          >
            Book Consultation
          </button>

          <div className="mt-5">
            <Link
              to="/portfolio"
              className="text-[#C8A97E] font-medium"
            >
              ← Back to Portfolio
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default PortfolioDetails;