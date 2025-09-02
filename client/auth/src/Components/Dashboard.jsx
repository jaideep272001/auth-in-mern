import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function Dashboard () {

    const navigate = useNavigate()
    const logout = () =>{
        axios.post("http://localhost:8000/api/auth/logout").then(res => {
            if(res.data.success === true){
                console.log(res)
                navigate("/login")
            }
        })
    }
    return(
        <>
        <button onClick={logout}>Logout</button>
        </>
    )
}