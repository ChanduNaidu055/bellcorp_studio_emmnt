import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  const fetchMyEvents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/events/my-events", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEvents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);
  const handleCancel = async (eventId) => {
    if (!window.confirm("Are you sure you want to cancel this registration?"))
      return;

    try {
      const token = localStorage.getItem("token");
      await API.delete(`/events/cancel/${eventId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Registration cancelled!");

      setEvents(events.filter((e) => e._id !== eventId));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel!!");
      console.log(err);
    }
  };

  const today = new Date();

  const upcoming = events.filter((e) => new Date(e.date) > today);

  const past = events.filter((e) => new Date(e.date) < today);

  return (
    <div className="dashboard-bg">
      <div className="dashboard">
        <h1 style={{ marginTop: "-40px" }}>Dashboard</h1>

        <div className="summary">
          <div className="summary-card">
            <h3>{events.length}</h3>
            <p>Total Registered</p>
          </div>

          <div className="summary-card">
            <h3>{upcoming.length}</h3>
            <p>Upcoming Events</p>
          </div>

          <div className="summary-card">
            <h3>{past.length}</h3>
            <p>Past Events</p>
          </div>
        </div>

        <h3>Upcoming Events</h3>
        {upcoming.length === 0 ? (
          <p>No upcoming events.</p>
        ) : (
          upcoming.map((e) => (
            <div
              key={e._id}
              className="event-card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <strong>{e.name}</strong>
                <p>{new Date(e.date).toDateString()}</p>
              </div>
              <button
                onClick={() => handleCancel(e._id)}
                className="cancel-btn"
                style={{
                  backgroundColor: "#ff4d4d",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  width: "100px",
                }}
              >
                Cancel
              </button>
            </div>
          ))
        )}

        <h3>Past Events</h3>
        {past.length === 0 ? (
          <p>No past events.</p>
        ) : (
          past.map((e) => (
            <div key={e._id} className="event-card">
              <strong>{e.name}</strong>
              <p>{new Date(e.date).toDateString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
