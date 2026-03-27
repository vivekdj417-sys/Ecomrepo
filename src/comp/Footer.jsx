import { Link } from "react-router-dom";
import logo from "./Vlogo.png";
export default function Footer(){
    return(
        <div className="footercontainer">
            <div className="flogo">
                <img src="/Vlogo"  />
            </div>
            <div className="aya">
                <ul>
                    <li>
                        <Link to="/">
                        Home</Link>
                    </li>
                    <li>
                        <Link to="/about">
                        About us</Link>
                    </li>
                    <li>
                        <Link to="/contact">
                        Contact us</Link>
                    </li>
                    <li>
                        <h5>Phone number : 7249667229</h5>
                    </li>
                    <li>
                       <h5>email:vivekdj417@gmail.com</h5> 
                    </li>
                </ul>
            </div>
        </div>
    )
}
 