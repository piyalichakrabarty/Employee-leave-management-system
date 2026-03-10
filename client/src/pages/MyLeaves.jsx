import { useEffect, useState } from "react";
import API from "../services/api";

function MyLeaves() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const fetchLeaves = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await API.get("/leaves/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLeaves(res.data);
      } catch (error) {
        alert("Failed to fetch leave requests");
      }
    };

    fetchLeaves();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-5">My Leave Requests</h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Type</th>
                <th className="border p-2">Start Date</th>
                <th className="border p-2">End Date</th>
                <th className="border p-2">Days</th>
                <th className="border p-2">Reason</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Comment</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave._id}>
                  <td className="border p-2">{leave.leaveType}</td>
                  <td className="border p-2">
                    {new Date(leave.startDate).toLocaleDateString()}
                  </td>
                  <td className="border p-2">
                    {new Date(leave.endDate).toLocaleDateString()}
                  </td>
                  <td className="border p-2">{leave.days}</td>
                  <td className="border p-2">{leave.reason}</td>
                  <td className="border p-2">{leave.status}</td>
                  <td className="border p-2">{leave.managerComment || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyLeaves;