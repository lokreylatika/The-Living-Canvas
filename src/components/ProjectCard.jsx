import { Link } from "react-router-dom";

function ProjectCard({ id, title, image }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
      <img src={image} alt={title} className="w-full h-60 object-cover"/>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-[#1E3A5F] mb-4">{title}</h3>
        <Link to={`/portfolio/${id}`}>
          <button className="w-full bg-[#1E3A5F] text-white py-2 rounded-lg font-medium transition-all duration-300 hover:bg-[#C8A97E] hover:text-[#1E3A5F]">View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;