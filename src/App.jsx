import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./views/Home";
import MypageA from "./views/MypageA";
import MypageB from "./views/MypageB";
import MypageC from "./views/MypageC";
import MypageD from "./views/MypageD";
import NotFound from "./views/NotFound";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/MypageA" element={<MypageA />} />
          <Route path="/MypageB" element={<MypageB />} />
          <Route path="/MypageC" element={<MypageC />} />
          <Route path="/MypageD" element={<MypageD />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}