import Fluttershy from "../assets/Fluttershy.jpeg";
import "../css/SelectionBar.css";
export default function SelectionBar() {
  return (
    <div className="selection-bar">
      <a className="nav-link" href="#sobre">
        <img className="nav-icon" src={Fluttershy} alt="Fluttershy" />
        <p>Sobre</p>
      </a>
      <a className="nav-link" href="#iphones">
        <img className="nav-icon" src={Fluttershy} alt="iPhones" />
        <p>iPhones</p>
      </a>
      <a className="nav-link social-media" href="#social">
        <img className="nav-icon" src={Fluttershy} alt="iPhones" />
        <p>Social</p>
      </a>
    </div>
  );
}
