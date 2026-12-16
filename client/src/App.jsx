
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Bookshop from "./pages/Bookshop/Bookshop";
import Village from "./pages/Village/Village";
import Characters from "./pages/Characters/Characters";
import CreativeStudio from "./pages/CreativeStudio/CreativeStudio";
import Freebies from "./pages/Freebies/Freebies";
import Community from "./pages/Community/Community";
import MyWorld from "./pages/MyWorld/MyWorld";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bookshop" element={<Bookshop />} />
        <Route path="/village" element={<Village />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/creative-studio" element={<CreativeStudio />} />
        <Route path="/freebies" element={<Freebies />} />
        <Route path="/community" element={<Community />} />
        <Route path="/my-world" element={<MyWorld />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
