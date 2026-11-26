import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchTickets = async () => {
    try {
      const response = await API.get("/tickets");
      setTickets(response.data.tickets);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
      return;
    }

    const loadTickets = async () => {
      await fetchTickets();
    };

    loadTickets();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Support Ticket Dashboard</h2>

        <div>
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h3>My Tickets</h3>

        <button onClick={() => navigate("/create-ticket")}>
          + Create New Ticket
        </button>

        {loading && <p>Loading tickets...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && tickets.length === 0 && (
          <p>No tickets found. Create your first ticket.</p>
        )}

        <div className="ticket-list">
          {tickets.map((ticket) => (
            <div className="ticket-card" key={ticket._id}>
              <h3>{ticket.title}</h3>
              <p>{ticket.description}</p>
              <p>Category: {ticket.category}</p>
              <p>Priority: {ticket.priority}</p>
              <p>Status: {ticket.status}</p>

              <button onClick={() => navigate(`/tickets/${ticket._id}`)}>
                View Details
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
