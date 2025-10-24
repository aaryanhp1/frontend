import { useNavigate } from "react-router-dom";
import MainLayout from "../../template/MainLayout";
import Button from "../../atoms/Button";
import "./History.css";

interface Transaction {
  type: string;
  amount: number;
  date: string;
  balance: number;
}

const History: React.FC = () => {
  const navigate = useNavigate();
  const transactions: Transaction[] = JSON.parse(
    localStorage.getItem("transactions") || "[]"
  ).reverse();

  const balance = Number(localStorage.getItem("balance")) || 50000;

  return (
    <MainLayout>
      <div className="history-container">
        <h2 className="history-title">Transaction History</h2>
        <h3 className="balance-text">Current Balance: ₹{balance.toLocaleString()}</h3>

        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : ( 
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount (₹)</th>
                <th>Balance (₹)</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i} className={t.type === "Deposit" ? "deposit-row" : "withdrawal-row"}>
                  <td>{t.date}</td>
                  <td>{t.type}</td>
                  <td>{t.amount.toLocaleString()}</td>
                  <td>{t.balance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="button-group">
          <Button label="Back to Home" onClick={() => navigate("/home")} />
        </div>
      </div>
    </MainLayout>
  );
};

export default History;
