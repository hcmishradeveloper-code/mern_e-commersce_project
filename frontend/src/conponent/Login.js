import {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';

function Login(){
    const navigate = useNavigate();
        const [email, setEamil] = useState("");
        const [password, setPassword] = useState("")

        useEffect(()=>{
           let auth = localStorage.getItem('user')
            if(auth){
                navigate("/")
            }
        }, [])

        const loginHandler=async()=>{
            console.log(email, password);
            let res = await fetch("http://localhost:4200/login", {
                method:'post',
                body:JSON.stringify({email, password}),
                headers: {
                    'Content-Type':'Application/json'
                }
            })
            res = await res.json();
            console.log(res)
            if(res.auth){
               localStorage.setItem("user", JSON.stringify(res.user))
               localStorage.setItem("token", JSON.stringify(res.auth))
               navigate("/")
            } else {
                alert('Something went wrong, Please enter correct details ')
            }
        }


    return(
        <div className="register">
            <h2>Login Form</h2>
            <input className="input-box" type="email" placeholder="Enter Email" name="email" value={email} onChange={(e)=>setEamil(e.target.value)}/>
            <input className="input-box" type='password' placeholder="Enter Password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button className="signup-btn" type="button" onClick={loginHandler}>Login</button>
        </div>
    )
}
export default Login;