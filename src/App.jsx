import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import "./i18n/i18n"


function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

