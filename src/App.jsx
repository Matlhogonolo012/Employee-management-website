import './App.css'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AboutUs from './pages/AboutUs';

function App() {
return (
<BrowserRouter>
  <div className="container">
    <Navbar />

    <Routes>
      <Route path="/" element={<LandingPage />} />
       <Route path="/Aboutus" element={<AboutUs />} />
    </Routes>

  </div>
</BrowserRouter>
);
}


export default App
