import { Link } from "react-router-dom";
import { useContext } from "react";
import { SavedProjectsContext } from "../context/SavedProjectsContext";

function Portfolio() {
   const { saveProject } = useContext(SavedProjectsContext);
  const projects = [
    {
      id: 1,
      title: "Luxury Living Room",
      category: "Residential",
      image:
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      description:
        "A modern luxury living room with elegant furniture and warm lighting.",
    },
    {
      id: 2,
      title: "Modern Kitchen",
      category: "Residential",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      description:
        "Contemporary kitchen design with premium finishes and smart storage.",
    },
    {
      id: 3,
      title: "Corporate Office",
      category: "Commercial",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      description:
        "A productive workspace designed with functionality and aesthetics.",
    },
    {
      id: 4,
      title: "Luxury Bedroom",
      category: "Residential",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
      description:
        "Sophisticated bedroom interiors offering comfort and elegance.",
    },
    {
      id: 5,
      title: "Restaurant Interior",
      category: "Commercial",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      description:
        "Stylish restaurant ambiance designed for a memorable dining experience.",
    },
    {
      id: 6,
      title: "Villa Interior",
      category: "Luxury",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
      description:
        "Premium villa interiors crafted with luxury and sophistication.",
    },
  ];
  
  return (
    <div className="min-h-screen bg-[#FAF7F2] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-[#2F2F2F] mb-4">
            Our Portfolio
          </h1>

          <p className="text-[#6B6B6B] text-lg max-w-3xl mx-auto">
            Explore our collection of beautifully crafted interior design
            projects that blend creativity, elegance, and functionality.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <span className="bg-[#C8A97E]/20 text-[#C8A97E] px-3 py-1 rounded-full text-sm">
                  {project.category}
                </span>

                <h2 className="text-2xl font-semibold text-[#2F2F2F] mt-4 mb-3">
                  {project.title}
                </h2>

                <p className="text-[#6B6B6B] mb-5">
                  {project.description}
                </p>

                {/* Dynamic Routing */}
                <Link
                  to={`/portfolio/${project.id}`}
                  className="inline-block bg-[#C8A97E] text-white px-5 py-2 rounded-lg hover:bg-[#b89669] transition"
                >
                  View Details
                </Link>

                <button
                  onClick={() => saveProject(project)}
                  className="ml-4 inline-block border border-[#C8A97E] text-[#C8A97E] px-5 py-2 rounded-lg hover:bg-[#C8A97E] hover:text-white transition"
                >
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-white rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-4xl font-bold text-[#2F2F2F] mb-4">
            Ready to Design Your Dream Space?
          </h2>

          <p className="text-[#6B6B6B] mb-6 text-lg">
            Let our experts transform your ideas into stunning interiors.
          </p>

          <Link
            to="/contact"
            className="bg-[#C8A97E] text-white px-8 py-3 rounded-lg hover:bg-[#b89669] transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;