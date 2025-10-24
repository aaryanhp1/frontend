import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../atoms/Button";
import Input from "../../atoms/Input";
import Label from "../../atoms/Label";
import MainLayout from "../../template/MainLayout";
import "../Home/Home.css";

const Withdrawal: React.FC = () => {
  const navigate = useNavigate();

  const [balance, setBalance] = useState<number>(
    Number(localStorage.getItem("balance")) || 50000
  );
  const [amount, setAmount] = useState<string>("");
  const [breakdown, setBreakdown] = useState<{
    fiveThousand: number;
    thousand: number;
    fiveHundred: number;
    hundred: number;
  } | null>(null);

  const handleWithdraw = () => {
    const numAmount = Number(amount);

    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (numAmount % 100 !== 0) {
      alert("Amount must be a multiple of 100");
      return;
    }

    if (numAmount > balance) {
      alert("Insufficient balance");
      return;
    }

    let remaining = numAmount;
    const fiveThousand = Math.floor(remaining / 5000);
    remaining %= 5000;
    const thousand = Math.floor(remaining / 1000);
    remaining %= 1000;
    const fiveHundred = Math.floor(remaining / 500);
    remaining %= 500;
    const hundred = Math.floor(remaining / 100);
    remaining %= 100;

    const newBalance = balance - numAmount;
    setBalance(newBalance);
    setBreakdown({ fiveThousand, thousand, fiveHundred, hundred });
    localStorage.setItem("balance", newBalance.toString());

    const history = JSON.parse(localStorage.getItem("transactions") || "[]");
    history.push({
      type: "Withdrawal",
      amount: numAmount,
      date: new Date().toLocaleString(),
      balance: newBalance,
    });
    localStorage.setItem("transactions", JSON.stringify(history));
  };

  return (
    <MainLayout>
      <div className="deposit-container">
        <h2 className="deposit-title">Withdrawal</h2>
        <h3 className="balance-text">Current Balance: ₹{balance.toLocaleString()}</h3>

        <div className="deposit-box">
          <div className="input-group">
            <Label text="Enter Amount to Withdraw" />
            <Input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAmount(e.target.value)
              }
            />
          </div>
          <div className="button-group">
            <Button label="Submit" onClick={handleWithdraw} />
            <Button label="Back to Home" onClick={() => navigate("/")} />
          </div>
        </div>

        {breakdown && (
          <div className="popup-overlay">
            <div className="popup-content">
              <h3 className="popup-title">Cash Breakdown</h3>
              <p>₹5000 Notes: {breakdown.fiveThousand}</p>
              <p>₹1000 Notes: {breakdown.thousand}</p>
              <p>₹500 Notes: {breakdown.fiveHundred}</p>
              <p>₹100 Notes: {breakdown.hundred}</p>
              <h4 className="popup-title">New Balance: ₹{balance.toLocaleString()}</h4>

              <div className="button-group">
                <Button label="Done" onClick={() => navigate("/history")} />
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Withdrawal;
