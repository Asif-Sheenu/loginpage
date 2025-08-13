import React, { useState } from "react";
import Page from "./page";
import "./Login.css"; 

export const Login = () => {
  const [data] = useState({ email: "vishnu", password: "vishnu123" });
  const [mail, setmail] = useState("");
  const [pass, setpass] = useState("");
  const [state, setstate] = useState(false);

  const handleClick = () => {
    if (data.email === mail && data.password === pass) {
      setstate(true);
      alert("Login successful!");
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="login-container">
      {state ? (
        <Page />
      ) : (
        <div className="login-box">
          <h2 className="login-title">Login</h2>
          <input
            className="login-input"
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setmail(e.target.value)}
          />
          <input
            className="login-input"
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setpass(e.target.value)}
          />
          <button className="login-btn" onClick={handleClick}>
            Submit
          </button>
        </div>
      )}
    </div>
  );
};
