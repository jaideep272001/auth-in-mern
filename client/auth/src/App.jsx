import Register from "./Components/Register"
import Login from "./Components/Login"
import { Routes, Route } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
export default function App(){
  return(
    <>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />}/>
    </Routes>
    </>
  )
}