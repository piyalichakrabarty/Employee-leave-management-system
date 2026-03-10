import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function ManagerDashboard() {
  const [leaves, setLeaves] = useState([]);
  const navigate = useNavigate();

  const fetchLeaves = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/leaves/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setLeaves(res.data);
    } catch (error) {
      alert("Failed to load leave requests");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");
    const managerComment = prompt(`Enter comment for ${status}`) || "";

    try {
      await API.put(
        `/leaves/${id}/status`,
        { status, managerComment },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(`Leave ${status} successfully`);
      fetchLeaves();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Manager Dashboard</h2>
          <div className="flex gap-3">
            <Link
              to="/calendar"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Leave Calendar
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Employee</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Department</th>
                <th className="border p-2">Type</th>
                <th className="border p-2">From</th>
                <th className="border p-2">To</th>
                <th className="border p-2">Days</th>
                <th className="border p-2">Reason</th>
                <th className="border p-2">Vacation Left</th>
                <th className="border p-2">Sick Left</th>
                <th className="border p-2">Casual Left</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Comment</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map((leave) => (
                <tr key={leave._id}>
                  <td className="border p-2">{leave.user?.name}</td>
                  <td className="border p-2">{leave.user?.email}</td>
                  <td className="border p-2">{leave.user?.department}</td>
                  <td className="border p-2">{leave.leaveType}</td>
                  <td className="border p-2">
                    {new Date(leave.startDate).toLocaleDateString()}
                  </td>
                  <td className="border p-2">
                    {new Date(leave.endDate).toLocaleDateString()}
                  </td>
                  <td className="border p-2">{leave.days}</td>
                  <td className="border p-2">{leave.reason}</td>

                  <td className="border p-2">
                    {leave.user?.leaveBalance?.vacation}
                  </td>
                  <td className="border p-2">
                    {leave.user?.leaveBalance?.sick}
                  </td>
                  <td className="border p-2">
                    {leave.user?.leaveBalance?.casual}
                  </td>

                  <td className="border p-2">{leave.status}</td>
                  <td className="border p-2">{leave.managerComment || "-"}</td>

                  <td className="border p-2">
                    {leave.status === "pending" ? (
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => updateStatus(leave._id, "approved")}
                          className="bg-green-600 text-white px-3 py-1 rounded"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(leave._id, "rejected")}
                          className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      "Done"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;