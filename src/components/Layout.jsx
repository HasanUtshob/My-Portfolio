import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import ParticleBackground from "./ParticleBackground";

const Layout = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Detect scroll to toggle scroll button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 20, scale: 0.98 },
    in: { opacity: 1, y: 0, scale: 1 },
    out: { opacity: 0, y: -20, scale: 1.02 },
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4,
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "var(--smoky-black)" }}
    >
      <ParticleBackground />
      <div className="particles-bg">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "var(--smoky-black)" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-transparent border-t-[var(--orange-yellow-crayola)] rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 mx-3 my-4 mb-20 min-w-[259px] lg:max-w-[1200px] lg:mx-auto lg:flex lg:justify-center lg:items-stretch lg:gap-6 lg:my-15">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Sidebar />
        </motion.div>

        <div className="lg:min-w-[75%] lg:w-[75%] lg:m-0 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Navbar setActiveSection={setActiveSection} />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="relative"
            >
              <Outlet context={{ activeSection, setActiveSection }} />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="
              fixed bottom-15 right-5
              z-50
              w-12 h-12
              rounded-full
              bg-gradient-to-tr from-orange-400 to-purple-600
              shadow-lg shadow-orange-500/50
              text-white
              flex items-center justify-center
              font-bold text-2xl
              cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400
              md:right-10 md:bottom-10
              select-none
            "
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
