import { useState } from "react";
import TestimonialCard from "../components/TestimonialCard";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      review:
        "The Living Canvas transformed our home beautifully. The team understood our vision perfectly and delivered beyond expectations.",
    },
    {
      id: 2,
      name: "Rahul Verma",
      rating: 4,
      review:
        "Excellent interior design service with attention to detail. The project was completed on time and within budget.",
    },
    {
      id: 3,
      name: "Sneha Reddy",
      rating: 5,
      review:
        "Amazing experience! Our office now looks modern, elegant, and highly functional.",
    },
    {
      id: 4,
      name: "Arjun Patel",
      rating: 5,
      review:
        "Professional team with creative ideas. They completely changed the look of our living room.",
    },
    {
      id: 5,
      name: "Meera Nair",
      rating: 4,
      review:
        "Very satisfied with the final result. Communication could have been slightly better during the project.",
    },
    {
      id: 6,
      name: "Karan Gupta",
      rating: 3,
      review:
        "The designs were good, but there were a few delays in implementation. Overall a decent experience.",
    },
    {
      id: 7,
      name: "Ananya Rao",
      rating: 5,
      review:
        "Loved the modern and elegant approach. Every corner of our home feels fresh and welcoming.",
    },
    {
      id: 8,
      name: "Vikram Singh",
      rating: 4,
      review:
        "Great attention to detail and quality work. Would definitely recommend to friends and family.",
    },
    {
      id: 9,
      name: "Neha Kapoor",
      rating: 5,
      review:
        "From planning to execution, the entire process was smooth and professional. The team brought our ideas to life while adding creative touches we hadn't even considered.",
    }
  ]);

  const [showForm, setShowForm] = useState(false);

  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    review: "",
  });

  const handleChange = (e) => {
    setNewReview({
      ...newReview,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !newReview.name.trim() ||
      !newReview.review.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    const review = {
      ...newReview,
      id: Date.now(),
    };

    setTestimonials([...testimonials, review]);

    setNewReview({
      name: "",
      rating: 5,
      review: "",
    });

    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-[#1E3A5F] mb-4">
            Client Testimonials
          </h1>

          <p className="text-[#6B6B6B] text-lg max-w-3xl mx-auto">
            Hear what our clients say about their experience with
            The Living Canvas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              review={testimonial.review}
              rating={testimonial.rating}
            />
          ))}
        </div>

        {/* Write Review Button */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => setShowForm(!showForm)}
           className="mt-6 bg-[#C8A97E] hover:bg-[#b38f65] text-white px-8 py-3 rounded-xl transition"
          >
            {showForm ? "Close Form" : "Write a Review"}
          </button>
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="bg-white p-8 rounded-3xl shadow-lg max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-[#1E3A5F] mb-6 text-center">
              Write a Review
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block mb-2 font-medium text-[#1E3A5F]">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={newReview.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-[#C8A97E]"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium text-[#1E3A5F]">
                  Rating
                </label>

                <select
                  name="rating"
                  value={newReview.rating}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-[#C8A97E]"
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium text-[#1E3A5F]">
                  Review
                </label>

                <textarea
                  name="review"
                  rows="4"
                  value={newReview.review}
                  onChange={handleChange}
                  placeholder="Share your experience..."
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-[#C8A97E]"
                />
              </div>

              <button
                type="submit"
                className="mt-6 bg-[#C8A97E] hover:bg-[#b38f65] text-white px-8 py-3 rounded-xl transition"
              >
                Submit Review
              </button>

            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Testimonials;