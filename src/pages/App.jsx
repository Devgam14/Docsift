import "./App.css";
import Nav from "./Nav.jsx";
import Login from "./Login.jsx"
import Features from "./Features.jsx";
//import Topmain from "./Topmain.jsx";
import Landing from "./Landingpage.jsx";
import Register from "./Register.jsx"
import { Routes, Route } from "react-router-dom";
import SummaryPage from "./Summarise.jsx"
//import myFile from "../assets/illustration 1.webp";
function App() {
    return (
        <div className="bg-primary h-[140vh]">
            <Nav />
            <Routes>
              <Route path="/" element={<Landing/>} />
              <Route path="/summarise" element={<SummaryPage/>} />
              <Route path="/login" element={<Login/>} />
              <Route path="/register" element={<Register/>} />
              
            </Routes>
        </div>
    );
}

export default App;
