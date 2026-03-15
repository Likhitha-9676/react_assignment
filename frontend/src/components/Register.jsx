import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles.css";

function Register(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [otp,setOtp]=useState("");
const [otpSent,setOtpSent]=useState(false);

const navigate = useNavigate();

const handleSendOtp = async (e)=>{
  e.preventDefault();
  try{
    const res = await axios.post("http://localhost:5000/register",{
      name,
      email,
      password
    });
    alert(res.data.message);
    setOtpSent(true);
  }catch(err){
    alert(err.response?.data?.message || "Registration Failed");
  }
};

const handleVerifyOtp = async (e)=>{
  e.preventDefault();
  try{
    const res = await axios.post("http://localhost:5000/verify-otp",{
      email,
      otp
    });
    alert(res.data.message);
    navigate("/");
  }catch(err){
    alert(err.response?.data?.message || "OTP Verification Failed");
  }
};

return(
<div className="overlay">
<div className="auth-card">
<h2>Sign Up</h2>
<form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
disabled={otpSent}
/>
<input
type="email"
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
disabled={otpSent}
/>
<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
disabled={otpSent}
/>
{otpSent && (
<input
type="text"
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
required
/>
)}
<button type="submit">{otpSent ? "Verify OTP & Sign Up" : "Send OTP"}</button>
</form>
</div>
</div>
);

}

export default Register;