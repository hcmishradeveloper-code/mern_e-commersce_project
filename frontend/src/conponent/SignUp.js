import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SingUp(){
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEamil] = useState("");
    const [password, setPassword] = useState("")

    useEffect(()=>{
        const auth = localStorage.getItem('user')
         if (auth){
            navigate("/")
         }

       }, [])
 
    const submitHandler=async()=>{
        let result = await fetch("http://localhost:4200/register", {
           method:'post',
           body: JSON.stringify({name, email, password}),
           headers: {
            'Content-Type':"Application/json"
           } 
        })
         result = await result.json();
         if(result){
            localStorage.setItem('user', JSON.stringify(result.user))
            localStorage.setItem('token', JSON.stringify(result.auth))
            navigate("/")
         }  
     }

    return (
        <div className="register">
            <h2>Registation Form</h2>
            <input className="input-box" type='text' placeholder="Enter Name" name="name" value={name} onChange={(e)=>setName(e.target.value)}/>
            <input className="input-box" type='email' placeholder="Enter Email" name="email" value={email} onChange={(e)=>setEamil(e.target.value)}/>
            <input className="input-box" type='password' placeholder="Enter Password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button className="signup-btn" type="button" onClick={submitHandler}>Sign Up</button>
        </div>
    )
}

export default SingUp;