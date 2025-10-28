import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>CampusPool</h1>

      <div className="cards-container">
        <div className="card" onClick={() => navigate('/notes')}>Share Resources</div>
        <div className="card" onClick={() => navigate('/hostel-updates')}>Hostel Updates</div>
        <div className="card" onClick={() => navigate('/lost-found')}>Lost & Found</div>
      </div>
    </div>
  );
};
