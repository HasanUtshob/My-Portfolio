import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = ({ setActiveSection }) => {
  const location = useLocation();

  const navItems = [
    { name: "About", path: "/" },
    { name: "Resume", path: "/resume" },
    { name: "Project's", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Mobile Navbar - Fixed at bottom */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="fixed bottom-0 left-0 w-full backdrop-blur-[15px] border-t border-solid z-50 lg:hidden"
        style={{
          background: "rgba(15, 15, 15, 0.9)",
          borderColor: "var(--jet)",
          boxShadow: "var(--shadow-3)",
        }}
      >
        <ul className="flex justify-center items-center px-4 py-2">
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              className="flex-1"
            >
              <Link
                to={item.path}
                className={`block text-center py-3 px-2 rounded-lg transition-all duration-300 ${
                  isActive(item.path)
                    ? "text-[var(--orange-yellow-crayola)] bg-[var(--orange-yellow-crayola)]/10"
                    : "text-[var(--light-gray)] hover:text-[var(--orange-yellow-crayola)] hover:bg-[var(--orange-yellow-crayola)]/5"
                }`}
                onClick={() => setActiveSection(item.name.toLowerCase())}
              >
                <span className="text-xs font-medium">{item.name}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.nav>

      {/* Desktop Navbar - Positioned at top right */}
      <motion.nav
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="hidden lg:block absolute top-0 right-0 z-40"
        style={{
          borderRadius: "0 0 0 20px",
          background: "rgba(15, 15, 15, 0.9)",
          backdropFilter: "blur(15px)",
          border: "1px solid var(--jet)",
          borderTop: "none",
          borderRight: "none",
          boxShadow: "var(--shadow-2)",
        }}
      >
        <ul className="flex gap-2 p-4">
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
            >
              <Link
                to={item.path}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? "text-[var(--orange-yellow-crayola)] bg-[var(--orange-yellow-crayola)]/10 shadow-glow"
                    : "text-[var(--light-gray)] hover:text-[var(--orange-yellow-crayola)] hover:bg-[var(--orange-yellow-crayola)]/5"
                }`}
                onClick={() => setActiveSection(item.name.toLowerCase())}
              >
                {item.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.nav>
    </>
  );
};

export default Navbar;
