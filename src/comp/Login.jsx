import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login (){
    const navigate = useNavigate();
    const [email,setemail] = useState("");
    const [password,setpassword] = useState("");

    const onsubmit = (e) => {
        e.preventDefault();
        console.log("Login Clicked");
        navigate('/');
    }

    return(
        <form onSubmit={onsubmit}>
            <div className="inp">
                <input 
                    onChange={(e)=>setemail(e.target.value)} 
                    type="email" 
                    placeholder="Enter your Email" 
                    required
                />

                <input  
                    onChange={(e)=>setpassword(e.target.value)} 
                    type="password" 
                    placeholder="Enter your password" 
                    required 
                />

                <button type="submit">Login</button>
            </div>
        </form>
    ) 
}