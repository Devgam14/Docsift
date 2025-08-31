import "./App.css";
import Nav from "./Nav.jsx";
import Features from "./Features.jsx";
import Topmain from "./Topmain.jsx";
import myFile from "../assets/myfile.webp";
function App() {
    return (
        <div className="bg-primary h-[140vh]">
            <Nav />
            <Topmain />
            <div
                className="h-[30%] w-[90vw]
            bg-cover bg-center ml-[5%]"
                style={{ backgroundImage: `url(${myFile})` }}
            ></div>
            <Features />
        </div>
    );
}

export default App;
