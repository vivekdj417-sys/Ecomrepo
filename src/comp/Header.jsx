import React from "react";
import {Link} from "react-router-dom";
import logo from "./Vlogo.png";
export default function Header(){
    return (
        <div className="headcontainer">
            <div className="logo">
                <img src={logo} alt="logo" />
            </div>
            <div className="otherc">
               <Link to="/"
               >
                 Home
               </Link>
               <Link to="/about"
               >
                About us
               </Link>
               <Link to="/product"
               >
                 Product
               </Link>
               <Link to="/contact"
               >
                 Contact us
               </Link>
            </div>
            <div className="others">
                <Link to="/login">Login</Link>
            </div>
        </div>
    )
}