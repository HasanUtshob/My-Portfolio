import { useState, useEffect, memo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router-dom";
import { IoEyeOutline, IoChevronDown } from "react-icons/io5";
import { portfolioData } from "../data/portfolioData";
import LoadingSpinner, { SkeletonLoader } from "./LoadingSpinner";
import LazyImage from "./LazyImage";
import { preloadCriticalImages } from "../utils/imagePreloader";

const Portfolio = memo(() => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();
  const [headerRef, headerInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  const [projectsRef, projectsInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Categories must exactly match project.category values (case sensitive)
  const categories = ["all", "web design", "web applications"];

  // Load projects immediately for better performance
  useEffect(() => {
    const loadProjects = async () => {
      setIsLoading(true);

      // Preload critical images for faster display
      const criticalImages = portfolioData
        .slice(0, 3)
        .map((project) => project.image);
      preloadCriticalImages(criticalImages);

      // Reduced loading time for better performance
      await new Promise((resolve) => setTimeout(resolve, 200));
      setProjects(portfolioData);
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  const filteredProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter
  );

  const handleFilterChange = useCallback((category) => {
    setActiveFilter(category);
    setIsSelectOpen(false);
  }, []);

  const handleProjectClick = useCallback(
    (project) => {
      navigate(`/project/${project.id}`);
    },
    [navigate]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="content-card-glass p-6 lg:p-10 relative overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
      </div>

      {/* Header */}
      <motion.header
        ref={headerRef}
        initial={{ opacity: 0, x: -50 }}
        animate={headerInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10"
      >
        <h2 className="article-title text-3xl lg:text-4xl font-bold mb-8 lg:mb-10 text-gradient-yellow">
          Portfolio
        </h2>
      </motion.header>

      <section>
        {/* Mobile Filter Select */}
        <div className="relative mb-6 lg:hidden">
          <button
            type="button"
            className="flex justify-between items-center w-full py-3 px-4 border border-solid rounded-2 text-sm font-light transition-transform duration-150"
            style={{
              background: "var(--eerie-black-2)",
              color: "var(--light-gray)",
              borderColor: "var(--jet)",
              borderRadius: "14px",
            }}
            onClick={() => setIsSelectOpen(!isSelectOpen)}
            aria-expanded={isSelectOpen}
            aria-haspopup="listbox"
          >
            <div className="capitalize truncate max-w-[85%]">
              {activeFilter === "all" ? "Select category" : activeFilter}
            </div>
            <IoChevronDown
              className={`transition-transform duration-150 ${
                isSelectOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSelectOpen && (
            <ul
              role="listbox"
              tabIndex={-1}
              className="absolute top-full mt-1.5 w-full p-1.5 border border-solid rounded-2 z-20 opacity-100 visible pointer-events-auto transition-all duration-150"
              style={{
                background: "var(--eerie-black-2)",
                borderColor: "var(--jet)",
                borderRadius: "14px",
                maxHeight: "200px",
                overflowY: "auto",
              }}
            >
              {categories.map((category) => (
                <li
                  key={category}
                  role="option"
                  aria-selected={activeFilter === category}
                >
                  <button
                    type="button"
                    className="w-full py-2 px-2.5 rounded-lg text-sm font-light text-left capitalize transition-colors duration-150 hover:bg-[hsl(240,2%,20%)]"
                    style={{
                      background: "var(--eerie-black-2)",
                      color: "var(--light-gray)",
                    }}
                    onClick={() => handleFilterChange(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Desktop Filter List */}
        <ul className="hidden lg:flex lg:justify-start lg:items-center lg:gap-6 lg:pl-1 lg:mb-8">
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                className={`text-base capitalize transition-colors duration-250 ${
                  activeFilter === category
                    ? "text-[var(--orange-yellow-crayola)]"
                    : "text-[var(--light-gray)] hover:text-[var(--light-gray-70)]"
                }`}
                onClick={() => handleFilterChange(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        {/* Projects Grid */}
        <motion.div ref={projectsRef} className="relative z-10">
          {isLoading ? (
            <div className="space-y-8">
              <LoadingSpinner
                size="large"
                text="Loading projects..."
                className="py-12"
              />
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="space-y-4">
                    <div className="w-full h-64 bg-white/10 rounded-2xl animate-pulse" />
                    <SkeletonLoader lines={2} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.ul
                key={activeFilter}
                variants={containerVariants}
                initial="hidden"
                animate={projectsInView ? "visible" : "hidden"}
                className="grid grid-cols-1 gap-8 mb-2.5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.length === 0 && (
                  <p className="text-center col-span-full text-gray-400 italic">
                    No projects found in this category.
                  </p>
                )}

                {filteredProjects.map((project) => (
                  <motion.li
                    key={project.id}
                    variants={itemVariants}
                    whileHover={{
                      y: -10,
                      transition: { duration: 0.3 },
                    }}
                    className="group"
                  >
                    <button
                      onClick={() => handleProjectClick(project)}
                      className="block w-full text-left cursor-pointer"
                      type="button"
                    >
                      <motion.figure
                        className="relative w-full h-64 rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-gray-800 to-gray-900"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* 3D hover effect overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                        {/* Enhanced icon box */}
                        <motion.div
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="icon-box-glow">
                            <IoEyeOutline size={20} />
                          </div>
                        </motion.div>

                        <LazyImage
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:brightness-75"
                        />

                        {/* Animated border */}
                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-400/50 rounded-2xl transition-all duration-300" />
                      </motion.figure>

                      <div className="px-2">
                        <motion.h3
                          className="text-lg font-semibold capitalize leading-tight mb-2 text-gradient-yellow group-hover:text-white transition-all duration-300"
                          whileHover={{ x: 5 }}
                        >
                          {project.title}
                        </motion.h3>

                        <motion.p
                          className="text-sm font-light capitalize opacity-70 group-hover:opacity-100 transition-all duration-300"
                          style={{ color: "var(--light-gray)" }}
                          whileHover={{ x: 5 }}
                        >
                          {project.category}
                        </motion.p>
                      </div>

                      {/* Hover glow effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300 -z-10" />
                    </button>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          )}
        </motion.div>
      </section>
    </motion.article>
  );
});

Portfolio.displayName = "Portfolio";

export default Portfolio;
