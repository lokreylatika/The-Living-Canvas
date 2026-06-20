import { useState } from "react";

function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser);
  const [isEditing, setIsEditing] = useState(false);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500 font-semibold">
          No user found. Please sign up or log in.
        </p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("activeUser", JSON.stringify(user));
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-[#2F2F2F] mb-6 border-b pb-3">
        My Profile
      </h2>

      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
          <input
            type="tel"
            name="phone"
            value={user.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-[#2F2F2F]">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-[#C8A97E] text-white px-5 py-2 rounded-lg hover:bg-[#b89568] transition"
            >
              Edit Profile
            </button>
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("activeUser");
                window.location.href = "/";
              }}
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
