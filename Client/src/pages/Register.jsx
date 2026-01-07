import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [name,setname] = useState("")
  const [email,setemail] = useState("")
  const [pass,setpass] = useState("")

  const registeruser = () =>{
    if(!name || !email || !pass){
      alert("Enter All Credentials !")
    }
    else{
      navigate("/")
      alert("User Registered Successfully !")
    }
  }

  return (
    <div className="auth">
      <h2>Register</h2>
      <input placeholder="Name" value={name} name="name" onChange={(e)=>setname(e.target.value)}/>
      <input placeholder="Email" value={email} name="email" onChange={(e)=>setemail(e.target.value)}/>
      <input placeholder="Password" type="password" name="pass" value={pass} onChange={(e)=>setpass(e.target.value)}/>
      <button onClick={registeruser}>Register</button>
      <span>Already User ? <Link to={"/"} className="link">Login</Link></span>
    </div>
  );
};

export default Register;
