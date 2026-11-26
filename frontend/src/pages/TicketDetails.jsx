import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [activities, setActivities] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [ticketRes, commentRes, activityRes] = await Promise.all([
          API.get(`/tickets/${id}`),
          API.get(`/comments/${id}`),
          API.get(`/activities/${id}`),
        ]);

        setTicket(ticketRes.data.ticket);
        setComments(commentRes.data.comments);
        setActivities(activityRes.data.activities);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load ticket details",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleComment = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    try {
      await API.post(`/comments/${id}`, { message });
      setMessage("");

      const response = await API.get(`/comments/${id}`);
      setComments(response.data.comments);

      const activityResponse = await API.get(`/activities/${id}`);
      setActivities(activityResponse.data.activities);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add comment");
    }
  };

  if (loading) return <p>Loading ticket details...</p>;
  if (error && !ticket) return <p className="error">{error}</p>;
  if (!ticket) return <p>Ticket not found.</p>;

  return (
    <div className="dashboard-content">
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>

      <h2>{ticket.title}</h2>
      <p>{ticket.description}</p>
      <p>Category: {ticket.category}</p>
      <p>Priority: {ticket.priority}</p>
      <p>Status: {ticket.status}</p>

      <hr />

      <h3>Comments</h3>

      {comments.length === 0 && <p>No comments yet.</p>}

      {comments.map((comment) => (
        <div className="ticket-card" key={comment._id}>
          <strong>{comment.user?.name || "User"}</strong>
          <p>{comment.message}</p>
        </div>
      ))}

      <form onSubmit={handleComment}>
        <textarea
          placeholder="Write your comment..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit">Add Comment</button>
      </form>

      <hr />

      <h3>Activity History</h3>

      {activities.length === 0 && <p>No activity recorded.</p>}

      {activities.map((activity) => (
        <div key={activity._id}>
          <strong>{activity.action}</strong>
          <p>{activity.details}</p>
          <small>
            {activity.user?.name || "User"} -{" "}
            {new Date(activity.createdAt).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default TicketDetails;
