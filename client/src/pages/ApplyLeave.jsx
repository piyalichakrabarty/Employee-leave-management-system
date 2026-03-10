import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ApplyLeave() {
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const applyLeave = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!leaveType) {
      newErrors.leaveType = "Leave type is required";
    }

    if (!startDate) {
      newErrors.startDate = "Start date is required";
    }

    if (!endDate) {
      newErrors.endDate = "End date is required";
    }

    if (!reason) {
      newErrors.reason = "Reason is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const token = localStorage.getItem("token");

    try {
      await API.post(
        "/leaves/apply",
        { leaveType, startDate, endDate, reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Leave applied successfully");
      navigate("/myleaves");
    } catch (error) {
      alert("Error applying leave");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-5">Apply Leave</h2>

        <form onSubmit={applyLeave}>

         
          <select
            className="w-full border px-4 py-2 rounded mb-2"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
          >
            <option value="">Select leave type</option>
            <option value="vacation">Vacation</option>
            <option value="sick">Sick</option>
            <option value="casual">Casual</option>
          </select>

          {errors.leaveType && (
            <p className="text-red-500 text-sm mb-1">{errors.leaveType}</p>
          )}

         
          <input
            type="date"
            className="w-full border px-4 py-2 rounded mb-2"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          {errors.startDate && (
            <p className="text-red-500 text-sm mb-2">{errors.startDate}</p>
          )}

          
          <input
            type="date"
            className="w-full border px-4 py-2 rounded mb-2"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          {errors.endDate && (
            <p className="text-red-500 text-sm mb-1">{errors.endDate}</p>
          )}

         
          <textarea
            placeholder="Enter reason"
            className="w-full border px-4 py-2 rounded mb-2"
            rows="4"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          {errors.reason && (
            <p className="text-red-500 text-sm mb-1">{errors.reason}</p>
          )}

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Submit Leave Request
          </button>

        </form>
      </div>
    </div>
  );
}

export default ApplyLeave;