import { useState } from "react";
import Footer from "../components/Footer";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#2F2F2F] mb-4">
            Contact Us
          </h1>

          <p className="text-[#6B6B6B] text-lg">
            We'd love to hear about your dream space.
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-6 text-center">
            Message sent successfully!
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-3xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-[#2F2F2F] font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#C8A97E]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#2F2F2F] font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#C8A97E]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#2F2F2F] font-medium">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#C8A97E]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#2F2F2F] font-medium">
                Project Type
              </label>

              <select
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#C8A97E]"
              >
                <option>Residential Interior</option>
                <option>Commercial Interior</option>
                <option>Office Design</option>
                <option>Luxury Villa</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block mb-2 text-[#2F2F2F] font-medium">
              Message
            </label>

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#C8A97E]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-8 w-full bg-[#C8A97E] hover:bg-[#b38f65] text-white py-3 rounded-xl font-semibold transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <h3 className="font-semibold text-[#C8A97E] mb-2">📍 Address</h3>
            <p className="text-[#6B6B6B]">
              Hyderabad, Telangana, India
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <h3 className="font-semibold text-[#C8A97E] mb-2">📞 Phone</h3>
            <p className="text-[#6B6B6B]">
              +91 98765 43210
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <h3 className="font-semibold text-[#C8A97E] mb-2">✉️ Email</h3>
            <p className="text-[#6B6B6B]">
              contact@thelivingcanvas.com
            </p>
          </div>
        </div>
           </div>

      <Footer />
    </div>
  );
}

export default Contact;