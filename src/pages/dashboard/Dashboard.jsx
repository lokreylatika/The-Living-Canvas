import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#FAF7F2]">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1E3A5F] text-white flex flex-col p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-8 tracking-wide text-[#C8A97E]">
          Dashboard
        </h1>

        <nav className="flex flex-col gap-3">
          <Link
            to="profile"
            className="px-3 py-2 rounded-lg hover:bg-[#2E5B8A] transition"
          >
            Profile
          </Link>
          <Link
            to="saved-projects"
            className="px-3 py-2 rounded-lg hover:bg-[#2E5B8A] transition"
          >
            Saved Projects
          </Link>
          <Link
            to="orders"
            className="px-3 py-2 rounded-lg hover:bg-[#2E5B8A] transition"
          >
            Orders
          </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-xl shadow-md p-6 h-full">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

export default Dashboard;
