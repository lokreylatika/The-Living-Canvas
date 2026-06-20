import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  const services = [
    {
      title: "Residential Design",
      description:
        "Creating elegant and functional living spaces tailored to your lifestyle.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    },
    {
      title: "Commercial Design",
      description:
        "Modern office and commercial interiors that inspire productivity.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600",
    },
    {
      title: "Space Planning",
      description:
        "Smart layouts that maximize comfort, functionality, and aesthetics.",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
    },
  ];

  const projects = [
    {
      title: "Luxury Living Room",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    },
    {
      title: "Modern Kitchen",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
    },
    {
      title: "Elegant Bedroom",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen">

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#2F2F2F] mb-6">
            Welcome to The Living Canvas
          </h2>

          <p className="text-[#6B6B6B] max-w-3xl mx-auto text-lg leading-relaxed">
            We transform ordinary spaces into extraordinary experiences.
            Whether it’s a cozy home, luxury villa, modern office, or
            commercial space, our expert designers bring creativity,
            functionality, and elegance to every project.
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#2F2F2F] mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#2F2F2F] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-[#6B6B6B]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="bg-[#C8A97E] text-white px-8 py-3 rounded-lg hover:bg-[#b69266]"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#2F2F2F] mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#2F2F2F]">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/portfolio"
              className="bg-[#C8A97E] text-white px-8 py-3 rounded-lg hover:bg-[#b69266]"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#2F2F2F] mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-[#C8A97E] mb-3">
                Creative Designs
              </h3>
              <p className="text-[#6B6B6B]">
                Unique concepts tailored to your vision.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-[#C8A97E] mb-3">
                Expert Team
              </h3>
              <p className="text-[#6B6B6B]">
                Experienced professionals with industry expertise.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-[#C8A97E] mb-3">
                Premium Quality
              </h3>
              <p className="text-[#6B6B6B]">
                High-quality materials and flawless execution.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-[#C8A97E] mb-3">
                Timely Delivery
              </h3>
              <p className="text-[#6B6B6B]">
                Projects completed on schedule without compromise.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* Call To Action */}
      <section className="bg-[#C8A97E] py-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Ready to Transform Your Space?
        </h2>

        <p className="text-white text-lg mb-8">
          Let's create interiors that reflect your personality and style.
        </p>

        <Link
          to="/contact"
          className="bg-white text-[#C8A97E] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Get Started
        </Link>
      </section>

      <Footer />
    </div>
  );
}

export default Home;