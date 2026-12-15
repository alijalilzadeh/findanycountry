import { useState } from "react";
import Navbar from "../components/Navbar";
import Home from "../components/Home";
import data from "../rest-countries-api-with-color-theme-switcher-master/data.json";
import { Routes, Route } from "react-router";
import DetailPage from "../components/DetailPage";
import { ThemeContext } from "../components/ThemeContext";
import { useContext } from "react";
import { createContext } from "react";
function App() {
  console.log(data);
  const [theme, setTheme] = useState("black");
  return (
    <div className={`w-full overflow-x-hidden h-screen flex flex-col items-center justify-start  ${theme === "light" ? "bg-[#fcfcfc] " : "bg-[#202c36]"}`}>
      <ThemeContext value={{ theme, setTheme }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:name" element={<DetailPage />} />
        </Routes>
      </ThemeContext>
    </div>
  );
}

export default App;
