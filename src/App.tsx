import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Resume from "@/pages/Resume";
import Background from "@/components/Background";
import { useState } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const goToResume = () => {
    setCurrentPage("resume");
  };

  const goToHome = () => {
    setCurrentPage("home");
  };

  return (
    <div className="relative min-h-screen">
      <Background />
      <Routes>
        <Route path="/" element={<Home onEnterResume={goToResume} />} />
        <Route path="/resume" element={<Resume onGoHome={goToHome} />} />
      </Routes>
    </div>
  );
}
