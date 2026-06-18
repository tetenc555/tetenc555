import "./App.css";
import Fluttershy from "./assets/Fluttershy.jpeg";
import SelectionBar from "./components/SelectionBar";

function App() {
  return (
    <div className="main-page">
      <img src={Fluttershy} alt="Fluttershy" className="main-photo" />
      <p>Bem-vindo ao meu cantinho!</p>
      <p className="instructions">Acesse um dos meus links! :3</p>
      <SelectionBar />
    </div>
  );
}

export default App;
