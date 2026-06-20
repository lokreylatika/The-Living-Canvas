import { createContext, useState } from "react";

export const SavedProjectsContext = createContext(null);

function SavedProjectsProvider({ children }) {
  const [savedProjects, setSavedProjects] = useState([]);

  const saveProject = (project) => {
    // Prevent duplicates
    if (!savedProjects.find((p) => p.id === project.id)) {
      setSavedProjects((prev) => [...prev, project]);
    }
  };

  return (
    <SavedProjectsContext.Provider value={{ savedProjects, saveProject }}>
      {children}
    </SavedProjectsContext.Provider>
  );
}

export default SavedProjectsProvider;
