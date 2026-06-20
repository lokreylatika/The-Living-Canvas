import { useContext } from "react";
import { SavedProjectsContext } from "../../context/SavedProjectsContext";

function SavedProjects() {
  const { savedProjects } = useContext(SavedProjectsContext);

  if (savedProjects.length === 0) {
    return <h2 className="text-center text-gray-600">No projects saved yet.</h2>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Saved Projects</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedProjects.map((project) => (
          <div key={project.id} className="bg-white shadow-md rounded-lg p-6">
            <img src={project.image} alt={project.title} className="h-48 w-full object-cover rounded-xl" />
            <h2 className="text-xl font-semibold mt-3">{project.title}</h2>
            <p className="text-gray-600">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedProjects;
