function About() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 px-6 md:px-16">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-[#2F2F2F] mb-4">
          About Us
        </h1>

        <p className="text-xl text-[#6B6B6B] italic">
          Where Every Space Tells a Story
        </p>
      </div>

      {/* Story Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
          alt="Interior Design"
          className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
        />

        <div>
          <h2 className="text-3xl font-semibold text-[#2F2F2F] mb-4">
            Our Story
          </h2>

          <p className="text-[#6B6B6B] leading-8">
            The Living Canvas was founded with a passion for transforming
            everyday spaces into extraordinary experiences. We believe that
            interiors should reflect personality, comfort, and functionality.
            From elegant homes to sophisticated workspaces, we create designs
            that inspire and elevate lifestyles.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-semibold text-[#C8A97E] mb-4">
            Our Mission
          </h3>

          <p className="text-[#6B6B6B] leading-7">
            To create beautiful, functional, and personalized interiors that
            enhance the quality of life for our clients while maintaining the
            highest standards of design excellence.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-semibold text-[#C8A97E] mb-4">
            Our Vision
          </h3>

          <p className="text-[#6B6B6B] leading-7">
            To become a leading interior design studio known for innovation,
            creativity, and delivering timeless spaces that inspire modern
            living.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mb-20">
        <h2 className="text-3xl font-semibold text-center text-[#2F2F2F] mb-10">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-[#C8A97E] mb-2">
              Custom Designs
            </h4>
            <p className="text-[#6B6B6B]">
              Tailored solutions that match your style and preferences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-[#C8A97E] mb-2">
              Premium Quality
            </h4>
            <p className="text-[#6B6B6B]">
              High-quality materials and attention to every detail.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-semibold text-[#C8A97E] mb-2">
              Expert Team
            </h4>
            <p className="text-[#6B6B6B]">
              Experienced professionals committed to excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-4xl font-bold text-[#C8A97E]">150+</h3>
          <p className="text-[#6B6B6B] mt-2">Projects Completed</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-4xl font-bold text-[#C8A97E]">100+</h3>
          <p className="text-[#6B6B6B] mt-2">Happy Clients</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-4xl font-bold text-[#C8A97E]">10+</h3>
          <p className="text-[#6B6B6B] mt-2">Years Experience</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-4xl font-bold text-[#C8A97E]">25+</h3>
          <p className="text-[#6B6B6B] mt-2">Design Awards</p>
        </div>
      </div>
    </div>
  );
}

export default About;