import React from "react";
import NavBar from "./components/NavBar/NavBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import Product from "./components/Product/Product";
import Pricing from "./components/Pricing/Pricing";
import Templates from "./components/Templates/Templates";
import Reviews from "./components/Reviews/Reviews";
import NoPage from "./components/NoPage/Nopage";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="*" element={<NoPage />} />
          {/* -------- Tap Mune Content --------- */}
          {/* <Route path="/proposals" element={<Proposals />} /> */}
          {/* <Route path="/contracts" element={<Contracts />} /> */}
          {/* ----------------------------------- */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
