import { useState } from "react";
import "./App.css";
import Home from "./pages/home";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import About from "./pages/about";

function App() {
  const [count, setCount] = useState(0);

  return (
    
    <Router>
        <div>
          <div className="container">
              <Header/>
          </div>
        </div>
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About/>}/>
      </Routes>
    </Router>
  );
}

export default App;
