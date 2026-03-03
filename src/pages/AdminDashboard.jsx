import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h4>Admin Panel</h4>
        <button onClick={() => navigate("/")}>Logout</button>
      </div>

      <div className="main-content">
        <div className="card-new">
          <h3>Product API List</h3>
          <p>Display your API data here.</p>
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;