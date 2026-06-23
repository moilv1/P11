import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./Home";
import NotFound from "./NotFound";
import About from "./About";
import Apartment from "./Apartment";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/*" element={<NotFound />} />
          <Route path="/About" element={<About />} />
          <Route path="/logement/:id" element={<Apartment />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
