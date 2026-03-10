import { useEffect, useState } from "react";
import API from "../services/api";

function LeaveCalendar() {
  const [leaves, setLeaves] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/leaves/calendar", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLeaves(res.data);
      } catch (error) {
        alert("Failed to fetch calendar");
      }
    };

    fetchCalendar();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }

  for (let day = 1; day <= totalDaysInMonth; day++) {
    days.push(day);
  }

  const getLeavesForDay = (day) => {
    if (!day) return [];

    const currentDay = new Date(year, month, day);
    currentDay.setHours(0, 0, 0, 0);

    return leaves.filter((leave) => {
      const start = new Date(leave.startDate);
      const end = new Date(leave.endDate);

      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);

      return currentDay >= start && currentDay <= end;
    });
  };

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={prevMonth}
            className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            Prev
          </button>

          <h2 className="text-2xl font-bold">
            {monthName} {year} Leave Calendar
          </h2>

          <button
            onClick={nextMonth}
            className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            Next
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2 text-center font-semibold">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            const dayLeaves = getLeavesForDay(day);

            return (
              <div
                key={index}
                className={`min-h-30 border rounded-lg p-2 ${
                  dayLeaves.length > 0 ? "bg-green-100" : "bg-white"
                }`}
              >
                {day && (
                  <>
                    <div className="font-bold mb-2">{day}</div>

                    <div className="space-y-1">
                      {dayLeaves.map((leave) => (
                        <div
                          key={leave._id}
                          className="text-xs bg-green-600 text-white px-2 py-1 rounded"
                        >
                          {leave.user?.name} - {leave.leaveType}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default LeaveCalendar;