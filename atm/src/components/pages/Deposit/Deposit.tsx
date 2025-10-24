import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../atoms/Button";
import Input from "../../atoms/Input";
import Label from "../../atoms/Label";
import MainLayout from "../../template/MainLayout";
import "../Home/Home.css";

const Deposit: React.FC = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState<number>(
    Number(localStorage.getItem("balance")) || 50000
  );
  const [amount, setAmount] = useState<string>("");
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [denominations, setDenominations] = useState({
    fiveThousand: 0,
    thousand: 0,
    fiveHundred: 0,
    hundred: 0,
  });

  const handleDepositSubmit = () => {
    if (amount && !isNaN(Number(amount)) && Number(amount) > 0) {
      setShowPopup(true);
    } else {
      alert("Please enter a valid amount");
    }
  };

  const handleDenominationSubmit = () => {
    const total =
      denominations.fiveThousand * 5000 +
      denominations.thousand * 1000 +
      denominations.fiveHundred * 500 +
      denominations.hundred * 100;

    if (total === Number(amount)) {
      const newBalance = balance + total;
      setBalance(newBalance);
      localStorage.setItem("balance", newBalance.toString());

      const history = JSON.parse(localStorage.getItem("transactions") || "[]");
      history.push({
        type: "Deposit",
        amount: total,
        date: new Date().toLocaleString(),
        balance: newBalance,
      });
      localStorage.setItem("transactions", JSON.stringify(history));

      alert("Deposit successful!");
      navigate("/history");
    } else {
      alert("Denomination total does not match the entered amount");
    }
  };

  return (
    <MainLayout>
      <div className="deposit-container">
        <h2 className="deposit-title">Deposit</h2>
        <h3 className="balance-text">Current Balance: ₹{balance.toLocaleString()}</h3>

        <div className="deposit-box">
          <div className="input-group">
            <Label text="Enter Amount" />
            <Input
              type="number"
              placeholder="Enter deposit amount"
              value={amount}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setAmount(e.target.value)
              }
            />
          </div>
          <div className="button-group">
            <Button label="Submit" onClick={handleDepositSubmit} />
            <Button label="Back to Home" onClick={() => navigate("/")} />
          </div>
        </div>

        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-content">
              <h3 className="popup-title">Enter Note Details</h3>
              {[
                { label: "5000 Notes", key: "fiveThousand", value: 5000 },
                { label: "1000 Notes", key: "thousand", value: 1000 },
                { label: "500 Notes", key: "fiveHundred", value: 500 },
                { label: "100 Notes", key: "hundred", value: 100 },
              ].map((note) => (
                <div className="input-group" key={note.key}>
                  <Label text={note.label} />
                  <Input
                    type="number"
                    placeholder={`Count of ${note.value} notes`}
                    value={denominations[note.key as keyof typeof denominations]}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDenominations({
                        ...denominations,
                        [note.key]: Number(e.target.value),
                      })
                    }
                  />
                </div>
              ))}
              <div className="button-group">
                <Button label="Deposit" onClick={handleDenominationSubmit} />
                <Button label="Cancel" onClick={() => setShowPopup(false)} />
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Deposit;
