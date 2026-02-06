import "./App.css";
import Footer from "./Footer";
import Course from "./Course";
import Navbar from "./Navbar";

function App(){
  return(
    <div>
      <Navbar/>
      <Course name="React JS" trainer="SasiKumar"/>
      <Course name="javascript" trainer="Dinesh"/>
      <Footer/>
    </div>
  );
}

export default App;
