import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { TbDownload } from "react-icons/tb";

export default function Navbar() {
  const [hasShadow, setHasShadow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setHasShadow(window.scrollY > 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 110,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  const handleResumeDownload = async () => {
    try {
      setDownloading(true);
      setProgress(0);

      const response = await fetch("/Ismail_Resume.pdf");
      if (!response.ok) throw new Error("Failed to fetch file");

      const contentLength = response.headers.get("Content-Length");
      const total = contentLength ? parseInt(contentLength, 10) : 0;

      const reader = response.body.getReader();
      let receivedLength = 0;
      const chunks = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunks.push(value);
        receivedLength += value.length;

        if (total) {
          setProgress(Math.round((receivedLength / total) * 100));
        }
      }

      const blob = new Blob(chunks);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Ismail_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setProgress(100);
      setTimeout(() => setDownloading(false), 1000);
    } catch (err) {
      console.error("Download failed:", err);
      setDownloading(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed lg:px-28 px-5 top-0 left-0 w-full z-50 bg-white p-5 transition-shadow duration-300 ${
          hasShadow ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo */}
          <motion.span
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollToSection("home")}
            className="text-lg font-extrabold cursor-pointer select-none"
          >
            ismail.dev
          </motion.span>

          {/* Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-x-7 font-semibold">
            {["about", "skills", "experience", "projects", "contact"].map((section) => (
              <motion.li
                key={section}
                className="group"
                whileHover={{ scale: 1.1 }}
              >
                <button onClick={() => scrollToSection(section)}>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
                <motion.span
                  className="w-0 transition-all duration-300 group-hover:w-full h-[2px] bg-black flex"
                  layout
                />
              </motion.li>
            ))}
          </ul>

          {/* Resume button (Desktop) */}
          <motion.button
            onClick={handleResumeDownload}
            className="hidden relative lg:inline-block px-4 py-2 font-medium group"
          >
            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
            <span className="absolute inset-0 w-full h-full bg-white border-2 border-black group-hover:bg-black"></span>
            <span className="relative text-black group-hover:text-white flex items-center gap-x-3">
              Resume <TbDownload size={16} />
            </span>
          </motion.button>

          {/* Mobile menu button */}
          <motion.button
            className="lg:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.2 }}
          >
            {isOpen ? <HiX /> : <HiOutlineMenu />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-0 right-0 w-2/3 h-full bg-white shadow-lg p-6 z-40"
          >
            <ul className="flex flex-col gap-y-6 text-lg font-semibold">
              {["about", "skills", "experience", "projects", "contact"].map((section) => (
                <li key={section}>
                  <button
                    onClick={() => scrollToSection(section)}
                    className="hover:text-gray-600"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={handleResumeDownload}
                  className="w-full px-4 py-2 border-2 border-black hover:bg-black hover:text-white"
                >
                  Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔹 Download Overlay with Progress */}
      <AnimatePresence>
        {downloading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md bg-black/40"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white px-8 py-6 rounded-2xl shadow-2xl text-center"
            >
              <p className="text-lg font-semibold mb-4">
                Resume is downloading...
              </p>
              <div className="w-64 h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-black"
                  style={{ width: `${progress}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-gray-600">{progress}%</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
