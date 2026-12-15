import { useState } from "react";
import Navbar from "../components/Navbar";
import Home from "../components/Home";
import data from "../rest-countries-api-with-color-theme-switcher-master/data.json";
import { Routes, Route } from "react-router";
import DetailPage from "../components/DetailPage";
function App() {
  console.log(data);
  return (
    <div className="w-full h-screen flex flex-col items-center justify-start ">
        <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/country/:name" element={<DetailPage/>}/>
      </Routes>
    </div>
  );
}

export default App;
