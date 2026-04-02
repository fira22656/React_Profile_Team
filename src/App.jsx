import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profil1 from "./pages/Profil1";
import Profil2 from "./pages/Profil2";
import Profil3 from "./pages/Profil3";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil-1" element={<Profil1 />} />
        <Route path="/profil-2" element={<Profil2 />} />
        <Route path="/profil-3" element={<Profil3 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;