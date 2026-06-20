function ServiceCard({ title, description, image }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
      <img src={image} alt={title} className="w-full h-60 object-cover"/>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-[#1E3A5F] mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default ServiceCard;