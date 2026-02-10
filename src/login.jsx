import React from 'react'
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate=useNavigate()
  const a="muni@gmail.com"
  const b="Muni1234"

  const fun=(()=>{
    
  const c=document.getElementsByClassName("mail")[0].value
  const d=document.getElementsByClassName("pass")[0].value
  console.log(c,d)
  if(a!=c || b!=d){
   
      
      alert("you don't have credentials")
     
     navigate("/sinup")
    
  }else{
    
    navigate("/pro")
  }
  
  })
  return (
    
      <div className="center">
      <div className="login">
        <input placeholder='enter email' type="email" className="mail"/>
        <input placeholder='enter password' type="password"className="pass"/>
        
      
      <button type="button" onClick={fun}>login</button>
     </div>

    </div>
  )
}

export default Login