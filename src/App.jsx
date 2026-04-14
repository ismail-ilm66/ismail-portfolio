import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Home from "./pages/Home";
import CustomCursor from "./utils/CursorAnimation";
import { Toaster } from "react-hot-toast";
import HelloSplash from "./components/HelloSplash";
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  return (
    <div className="font-sora scroll-smooth overflow-x-hidden">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
            padding: "15px 20px",
          },
          success: {
            duration: 4000,
          },
          error: {
            duration: 4000,
          },
        }}
      />
      {showSplash && <HelloSplash onFinish={() => setShowSplash(false)} />}
      {!showSplash && (
        <>
          <CustomCursor />
          <Navbar />
          <Home />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />

          <Footer />
        </>
      )}
    </div>
  );
}
