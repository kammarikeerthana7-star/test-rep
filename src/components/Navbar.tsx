import "../App.css";
import { FaHome } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import { ImAccessibility } from "react-icons/im";
import { Gi3dGlasses } from "react-icons/gi";
import { useNavigate } from "react-router";
const Navbar=()=>{
    const navigate =useNavigate();
    return(
        <div className="navbar">
        <div className="heading text-2xl">
            <h1>OFFICEMATE</h1>
        </div>  
        <div>
            <ul className="navbar-ul text-2xl">
                <li onClick={()=>{navigate("/")}}>Home</li>
                <li onClick={()=>{navigate("/about")}}>About</li>
                <li onClick={()=>{navigate("/help")}}>Help</li>
                <li onClick={()=>{navigate("/contact")}}>Contact</li>
                <li><FaHome /></li>
                <li><HiArrowDown /></li>
                <li><ImAccessibility /></li>
                <li><Gi3dGlasses /></li>
            </ul>
        </div>
        </div>
    )
}
export default Navbar;