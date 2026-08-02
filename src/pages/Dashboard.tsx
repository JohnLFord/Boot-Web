// import { Posts } from "../data/mockdata";
// import { Link } from "react-router-dom";
import MessageBoard from "../components/MessageBoard";

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Dashboard</h1>
      <MessageBoard />
    </div>
  );
};

export default Dashboard;