import Input from "../Form-Elements/input-text"
import Input_button from "../Form-Elements/Input-button"
import React from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function Register() {

    const [fullName, setFullName] = React.useState("");
    const [username, setUsername] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();
    console.log(fullName)

    const handleSumbit = (event) => {
        event.preventDefault();
        const formData = {
            name : fullName, 
            email : email, 
            password : password, 
            username : username
        }

        console.log(formData)
        axios.post("http://localhost:8000/api/auth/register",formData)
            .then(res => console.log(res))

    }

    const goToLogin = ()=>{
        navigate("/")
    }


    return (
        <div className="form-main">
            <form onSubmit={handleSumbit}>
                <div>
                    <h2 className="h2">CREATE ACCOUNT</h2>
                </div>
                <div>
                    <Input
                        type="text"
                        name="fname"
                        element_id="fname"
                        placeholder="Enter Your Name" 
                        value = {fullName}
                        onChange = {e => setFullName(e.target.value)}/>
                </div>
                <div>
                    <Input
                        type="text"
                        name="username"
                        element_id="username"
                        placeholder="Enter Your Username" 
                        value = {username}
                        onChange = {e => setUsername(e.target.value)}/>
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
                <div className="span-checkbox">
                    <span>
                        <Input
                        type = "checkbox"
                        name = "checkbox"
                        element_id ="checkbox"/>
                        </span>
                        <label  htmlFor="checkbox" className="checkbox-label">I Agree all Statemets in Terms and Conditions</label>
                </div>
                <div>
                    <Input_button 
                        onClick = {handleSumbit}/>
                </div>
                <div className="loginButton" onClick={goToLogin}>
                    Already a User? Login Here
                </div>
                
            </form>
        </div>

    )
}