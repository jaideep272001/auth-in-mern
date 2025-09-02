import Input from "../Form-Elements/input-text"
import Input_button from "../Form-Elements/Input-button"
import React from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";

export default function Login() {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();

    const goToRegister = () =>{
        navigate("/Register")
    }




    const handleSumbit = (event) => {
        event.preventDefault();
        const formData = {
            email : email,
            password : password
        }

        console.log(formData)
        axios.post("http://localhost:8000/api/auth/login",formData,{withCredentials : true})
            .then(res => {
                if(res.data.success === true) navigate("/dashboard");
            })

    }
    return (
        <div className="form-main">
            <form onSubmit={handleSumbit}>
                <div>
                    <h2 className="h2">Welcome to Epicurio! Login to Proceed</h2>
                </div>
                <div>
                    <Input
                        type="email"
                        name="email"
                        element_id="email"
                        placeholder="Enter Your Email ID" 
                        value = {email}
                        onChange = {e => setEmail(e.target.value)}/>
                </div>
                <div>
                    <Input
                        type="password"
                        name="password"
                        element_id="password"
                        placeholder="Enter Your Password"
                        value = {password}
                        onChange = {e => setPassword(e.target.value)} />
                </div>
                <div>
                    <Input_button 
                        onClick = {handleSumbit}/>
                </div>
                <div className="loginButton" onClick={goToRegister}>
                    New to Epicurio? Register Here
                </div>
                
            </form>
        </div>

    )
}