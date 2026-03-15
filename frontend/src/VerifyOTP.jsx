import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./styles.css";

function VerifyOTP(){

const [otp,setOtp]=useState("");

const location = useLocation();
const navigate = useNavigate();

const email = location.state?.email;

const handleVerify = async(e)=>{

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

<h2>Verify OTP</h2>

<p>OTP sent to {email}</p>

<form onSubmit={handleVerify}>

<input
type="text"
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
required
/>

<button type="submit">Verify OTP</button>

</form>

</div>

</div>

);

}

export default VerifyOTP;