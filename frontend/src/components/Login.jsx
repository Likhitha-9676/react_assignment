import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles.css";

function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate = useNavigate();

const handleLogin = async(e)=>{

e.preventDefault();

try{

const res = await axios.post("http://localhost:5000/login",{
email,
password
});

alert(res.data.message);

navigate("/dashboard");

}catch(err){

alert(err.response?.data?.message || "Login Failed");

}

};

return(

<div className="overlay">

<div className="auth-card">

<h2>Sign In</h2>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit">Login</button>

</form>

<p>
Don't have an account? <Link to="/register">Sign Up</Link>
</p>

</div>

</div>

);

}

export default Login;