import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      id: 1,
      title: "Residential Interior Design",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
      description:
        "Transform your home into a luxurious and comfortable living space with personalized interior solutions.",
    },
    {
      id: 2,
      title: "Commercial Interior Design",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      description:
        "Modern office and commercial interiors designed to improve productivity and create lasting impressions.",
    },
    {
      id: 3,
      title: "Space Planning",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      description:
        "Efficient layouts and smart planning to maximize functionality and aesthetics in every space.",
    },
    {
      id: 4,
      title: "Furniture Selection",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
      description:
        "Premium furniture recommendations that perfectly complement your interior theme and lifestyle.",
    },
    {
      id: 5,
      title: "Lighting Design",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
      description:
        "Elegant lighting solutions that enhance ambiance, comfort, and visual appeal.",
    },
    {
      id: 6,
      title: "3D Visualization",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
      description:
        "Realistic 3D designs and walkthroughs to help you visualize your dream interiors before execution.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      
      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-[#2F2F2F] mb-3">
                    {service.title}
                  </h2>

                  <p className="text-[#6B6B6B] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#2F2F2F] mb-14">
            Our Design Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="bg-[#C8A97E] text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                1
              </div>

              <h3 className="text-xl font-semibold text-[#2F2F2F] mb-2">
                Consultation
              </h3>

              <p className="text-[#6B6B6B]">
                Understanding your requirements, style, and vision.
              </p>
            </div>

            <div className="p-6">
              <div className="bg-[#C8A97E] text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                2
              </div>

              <h3 className="text-xl font-semibold text-[#2F2F2F] mb-2">
                Planning
              </h3>

              <p className="text-[#6B6B6B]">
                Creating layouts, concepts, and design strategies.
              </p>
            </div>

            <div className="p-6">
              <div className="bg-[#C8A97E] text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                3
              </div>

              <h3 className="text-xl font-semibold text-[#2F2F2F] mb-2">
                Design
              </h3>

              <p className="text-[#6B6B6B]">
                Developing detailed interior designs and visualizations.
              </p>
            </div>

            <div className="p-6">
              <div className="bg-[#C8A97E] text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4">
                4
              </div>

              <h3 className="text-xl font-semibold text-[#2F2F2F] mb-2">
                Execution
              </h3>

              <p className="text-[#6B6B6B]">
                Bringing the design to life with precision and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#2F2F2F] mb-14">
            Why Choose The Living Canvas?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
              <h3 className="text-2xl font-semibold text-[#C8A97E] mb-4">
                Experienced Designers
              </h3>

              <p className="text-[#6B6B6B]">
                Our team brings years of expertise in creating beautiful and
                functional interiors.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
              <h3 className="text-2xl font-semibold text-[#C8A97E] mb-4">
                Customized Solutions
              </h3>

              <p className="text-[#6B6B6B]">
                Every project is tailored to match your personality, lifestyle,
                and goals.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
              <h3 className="text-2xl font-semibold text-[#C8A97E] mb-4">
                Quality Assurance
              </h3>

              <p className="text-[#6B6B6B]">
                We ensure premium materials, flawless execution, and timely
                project delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#C8A97E] py-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Ready to Transform Your Space?
        </h2>

        <p className="text-white text-lg mb-8">
          Let's create interiors that reflect your style and personality.
        </p>

        <Link
          to="/contact"
          className="bg-white text-[#C8A97E] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Get a Free Consultation
        </Link>
      </section>
    </div>
  );
}

export default Services;