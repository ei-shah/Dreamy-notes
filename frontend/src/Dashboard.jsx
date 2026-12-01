import { Link, Outlet } from "react-router-dom";
import "./Dashboard.css";
import logo from "./assets/logo.png";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="sidebar">

        <div className="logo">
          <img src={logo} className="logo-img" />
          <h2>Notes</h2>
        </div>

        <h2 className="admin-h2">Admin Panel</h2>

        <Link to="/dashboard/add">
          <button>Add Product</button>
        </Link>

        <Link to="/dashboard/products">
          <button>View Products</button>
        </Link>

      </div>

      <div className="main">
        <Outlet />
      </div>

    </div>
  );
}

export default Dashboard;