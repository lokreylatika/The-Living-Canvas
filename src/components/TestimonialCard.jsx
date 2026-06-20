function TestimonialCard({ name, review, rating }) {
  return (
    <div data-testid="testimonial-card" className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      <div className="text-[#C8A97E] text-xl mb-3">
        {"⭐".repeat(rating)}
      </div>

      <p className="text-gray-600 italic leading-relaxed mb-4">
        "{review}"
      </p>

      <h3 className="text-lg font-semibold text-[#1E3A5F]">
        {name}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {rating}/5 Rating
      </p>

    </div>
  );
}

export default TestimonialCard;