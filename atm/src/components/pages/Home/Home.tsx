import { useNavigate } from "react-router-dom";
import MainLayout from "../../template/MainLayout";
import Button from "../../atoms/Button";
import "./Home.css";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <MainLayout>
      <div className="home-container">
        <h2 className="home-title">ATM Dashboard</h2>
        <div className="button-grid">
          <Button label="Deposit" onClick={() => navigate("/deposit")} />
          <Button label="Withdrawal" onClick={() => navigate("/withdrawal")} />
          <Button label="Transaction History" onClick={() => navigate("/history")} />
          <Button label="Logout" onClick={handleLogout} />
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
