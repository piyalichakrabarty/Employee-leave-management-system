import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);
    } catch (error) {
      alert("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (!user) {
    return <h2 className="p-6">Loading...</h2>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Employee Dashboard</h2>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        <div className="mb-6 space-y-2">
          <p><span className="font-semibold">Name:</span> {user.name}</p>
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Department:</span> {user.department}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-100 p-4 rounded">
            <h3 className="font-bold">Vacation</h3>
            <p>{user.leaveBalance.vacation} days</p>
          </div>

          <div className="bg-green-100 p-4 rounded">
            <h3 className="font-bold">Sick</h3>
            <p>{user.leaveBalance.sick} days</p>
          </div>

          <div className="bg-yellow-100 p-4 rounded">
            <h3 className="font-bold">Casual</h3>
            <p>{user.leaveBalance.casual} days</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/apply" className="bg-blue-600 text-white text-center p-4 rounded-lg">
            Apply Leave
          </Link>

          <Link to="/myleaves" className="bg-green-600 text-white text-center p-4 rounded-lg">
            My Leaves
          </Link>

          <Link to="/calendar" className="bg-purple-600 text-white text-center p-4 rounded-lg">
            Leave Calendar
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;