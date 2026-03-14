import { useState } from "react";
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";

function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate=useNavigate();

const handleLogin=async(e)=>{
e.preventDefault();

try{

const res=await axios.post("http://localhost:5000/login",{
email,
password
});

alert(res.data.message);
navigate("/dashboard");

}catch(err){
alert("Login failed");
}

};

return(

<div className="container">

<h2>Login</h2>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

</form>

<p>Don't have account? <Link to="/register">Register</Link></p>

</div>

);

}

export default Login;