const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

/* ================== MongoDB ================== */

mongoose.connect("mongodb://127.0.0.1:27017/loginDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


/* ================== Nodemailer ================== */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "tatireddylikhitha@gmail.com",
    pass: "ivss wibx mdnk ryjc"   // Gmail App Password
  },
  tls: {
    rejectUnauthorized: false
  }
});


/* ================== OTP Generator ================== */

function generateOTP(){
  return Math.floor(100000 + Math.random()*900000).toString();
}


/* ================== User Schema ================== */

const userSchema = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
  otp:String,
  verified:{
    type:Boolean,
    default:false
  }
});

const User = mongoose.model("User",userSchema);


/* ================== Register ================== */

app.post("/register", async(req,res)=>{

try{

const {name,email,password} = req.body;

let existingUser = await User.findOne({email});
const hashedPassword = await bcrypt.hash(password,10);
const otp = generateOTP();

if(existingUser){
  if(existingUser.verified){
    return res.status(400).json({message:"User already exists"});
  } else {
    // Resend OTP logic for an existing but unverified user
    existingUser.name = name;
    existingUser.password = hashedPassword;
    existingUser.otp = otp;
    await existingUser.save();
  }
} else {
  const newUser = new User({
    name,
    email,
    password:hashedPassword,
    otp
  });
  await newUser.save();
}

/* send email */

await transporter.sendMail({
  from:"tatireddylikhitha@gmail.com",
  to:email,
  subject:"Email Verification OTP",
  text:`Your OTP for verification is ${otp}`
});

res.json({
  message:"OTP sent to your email"
});

}catch(err){
console.log(err);
res.status(500).json({
  message:"Registration failed",
  error: err.toString()
});
}

});


/* ================== Verify OTP ================== */

app.post("/verify-otp", async(req,res)=>{

try{

const {email,otp} = req.body;

const user = await User.findOne({email});

if(!user){
  return res.status(400).json({
    message:"User not found"
  });
}

if(user.otp !== otp){
  return res.status(400).json({
    message:"Invalid OTP"
  });
}

user.verified = true;
user.otp = null;

await user.save();

res.json({
  message:"Email verified successfully"
});

}catch(err){
console.log(err);
res.status(500).json({
  message:"OTP verification failed"
});
}

});


/* ================== Login ================== */

app.post("/login", async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
  return res.status(400).json({
    message:"User not found"
  });
}

if(!user.verified){
  return res.status(400).json({
    message:"Please verify your email first"
  });
}

const match = await bcrypt.compare(password,user.password);

if(!match){
  return res.status(400).json({
    message:"Invalid password"
  });
}

res.json({
  message:"Login Successful"
});

}catch(err){

res.status(500).json({
  message:"Login failed"
});

}

});


/* ================== Server ================== */

app.listen(5000,()=>{
  console.log("Server running on port 5000");
});