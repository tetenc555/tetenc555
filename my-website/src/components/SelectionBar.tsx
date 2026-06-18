import { Link } from "react-router-dom";
import Fluttershy from "../assets/Fluttershy.jpeg";
import "../css/SelectionBar.css";
export default function SelectionBar() {
  return (
    <div className="selection-bar">
      <Link className="nav-link" to="/sobre">
        <img className="nav-icon" src={Fluttershy} alt="Fluttershy" />
        <p>Sobre</p>
      </Link>
      <Link className="nav-link" to="/iphones">
        <img className="nav-icon" src={Fluttershy} alt="iPhones" />
        <p>iPhones</p>
      </Link>
      <Link className="nav-link social-media" to="/social">
        <img className="nav-icon" src={Fluttershy} alt="iPhones" />
        <p>Social</p>
      </Link>
    </div>
  );
}
