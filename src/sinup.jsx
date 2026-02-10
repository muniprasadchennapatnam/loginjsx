import React from 'react'
import {useNavigate} from "react-router-dom"
const Sinup = () => {
  const nav=useNavigate()
  const fun=()=>{
  const a=document.getElementsByClassName("pas")[0].value
  const b=document.getElementsByClassName("conpas")[0].value
  
  if(a==b && a!=""){
    nav("/login")
  }else{
    alert("check conform password ")
  }
  }
  return (
    <div className="sinup-page">
    <div className='sinup'>
      <input type="email" placeholder="enter email" className="ema"/>
      <input type="password" placeholder="enter password" className="pas"/>
      <input type="password" placeholder="conform password" className="conpas"/>
      <button type="button" onClick={fun}>sinup</button>
    </div>
    </div>
  )
}

export default Sinup