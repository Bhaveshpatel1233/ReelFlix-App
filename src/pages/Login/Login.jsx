// src/pages/Login/Login.jsx
import React, { useState } from "react";
import "./Login.css";
import { signup, login } from "../../firebase"; 
import { useNavigate } from "react-router-dom";
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {
  const [signState, setSignState] = useState("Sign In"); 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  

  const navigate = useNavigate();
   
  const user_auth = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (signState === "Sign In") {
        
        const user = await login(email, password);
        alert("Login successful");
       
        navigate("/");
      } else {
        
        if (!name.trim()) {
          alert("Please enter your name for sign up");
          setLoading(false);
          return;
        }
        const user = await signup(name.trim(), email, password);
        alert("Signup successful — please login");
        setSignState("Sign In");
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      console.error("Auth error:", err);
     
      if (err.code) {
       
        if (err.code === "auth/email-already-in-use") alert("Email already in use. Try login.");
        else if (err.code === "auth/invalid-email") alert("Invalid email.");
        else if (err.code === "auth/weak-password") alert("Weak password. Use 6+ chars.");
        else alert(err.message || "Authentication error");
      } else {
        alert(err.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    loading ? <div className="spinner-container">
      <img src={netflix_spinner} alt="Loading..." className="spinner" />
    </div> :
    <div className="login">
      <h1 className="reel-logo">REELFLIX</h1>

      <div className="login-form">
        <h1>{signState}</h1>

        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your Name"
            />
          )}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : signState}
          </button>

          <div className="form-half">
            <div className="remember">
              <input id="remember" type="checkbox" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <p className="help-link">Need Help</p>
          </div>
        </form>

        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to ReelFlix?{" "}
              <span onClick={() => setSignState("Sign Up")} style={{ cursor: "pointer" }}>
                Sign UP Now
              </span>
            </p>
          ) : (
            <p>
              Already have account{" "}
              <span onClick={() => setSignState("Sign In")} style={{ cursor: "pointer" }}>
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;