import React from 'react'
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="navbar">
  <div className="nav">
    <div className="nav-left">
      <button><Link to="/login">login</Link></button>
      <button><Link to="/sinup">sinup</Link></button>
    </div>
     
    <div className="nav-center">
      pappulu shop
    </div>
  </div>
  
</div>

  )
}

export default Nav