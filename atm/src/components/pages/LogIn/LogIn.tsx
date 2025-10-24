import { useNavigate } from "react-router-dom";
import "./LogIn.css";
import { useState, type SetStateAction } from "react";
import MainLayout from "../../template/MainLayout";
import Input from "../../atoms/Input";
import Button from "../../atoms/Button";
import Label from "../../atoms/Label";

const LogIn = () => {
  const navigate = useNavigate();
  const [UserName, setUserName] = useState("");
  const [Password, setPassword] = useState("");

  const handleLogin = () => {
    navigate('/home');
  };

  return (
    <MainLayout>
      <div className="LoginContainer">
        <div className="CardBackground">
        </div>
        <div className="LoginBox">
          <h2 className="LoginTitle">ATM Access Portal</h2>
          <div className="name">
            <Label text="Account Number" />
            <Input
              type="text"
              placeholder="Enter Account Number"
              value={UserName}
              onChange={(e: { target: { value: SetStateAction<string> } }) =>
                setUserName(e.target.value)
              }
            />
          </div>
          <div className="password">
            <Label text="PIN" />
            <Input
              type="password"
              placeholder="Enter PIN"
              value={Password}
              onChange={(e: { target: { value: SetStateAction<string> } }) =>
                setPassword(e.target.value)
              }
            />
          </div>
          <div className="Submit">
            <Button label="Access ATM" onClick={handleLogin} />
          </div>
          <p>
            New User? <a href="/register">Create Account</a>
          </p>
        </div>
      </div>
    </MainLayout>
  );
};

export default LogIn;