import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchTickets = async () => {
    try {
      const response = await API.get("/tickets", {
        params: {
          status: statusFilter,
          priority: priorityFilter,
        },
      });

      setTickets(response.data.tickets);
      setError("");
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

    if (user.role !== "admin") {
      navigate("/dashboard");
      return;
    }

    const loadTickets = async () => {
      try {
        const response = await API.get("/tickets", {
          params: {
            status: statusFilter,
            priority: priorityFilter,
          },
        });

        setTickets(response.data.tickets);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load tickets");
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, [navigate, statusFilter, priorityFilter, user.role]);

  const updateTicket = async (ticketId, status, priority) => {
    try {
      await API.put(`/tickets/admin/${ticketId}`, {
        status,
        priority,
      });

      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update ticket");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div>
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h3>All Support Tickets</h3>

        <label>Filter by Status</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

        <label>Filter by Priority</label>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>

        {loading && <p>Loading tickets...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && tickets.length === 0 && <p>No tickets found.</p>}

        <div className="ticket-list">
          {tickets.map((ticket) => (
            <div className="ticket-card" key={ticket._id}>
              <h3>{ticket.title}</h3>
              <p>{ticket.description}</p>
              <p>User: {ticket.user?.name}</p>
              <p>Email: {ticket.user?.email}</p>
              <p>Category: {ticket.category}</p>

              <label>Status</label>
              <select
                value={ticket.status}
                onChange={(e) =>
                  updateTicket(ticket._id, e.target.value, ticket.priority)
                }
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>

              <label>Priority</label>
              <select
                value={ticket.priority}
                onChange={(e) =>
                  updateTicket(ticket._id, ticket.status, e.target.value)
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>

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

export default AdminDashboard;
