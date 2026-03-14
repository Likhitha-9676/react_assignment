import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles.css";

function Register() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const navigate = useNavigate();

const handleRegister = async (e) => {
e.preventDefault();

try {
  const res = await axios.post("http://localhost:5000/register", {
    name,
    email,
    password
  });

  alert(res.data.message);
  navigate("/");

} catch (err) {
  alert("Registration Failed");
}

};

return (



  <div className="auth-card">

    <h2>Register</h2>

    <form onSubmit={handleRegister}>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Register</button>

    </form>

    <p>
      Already have an account? <Link to="/">Login</Link>
    </p>

  </div>


);
}

export default Register;