import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoClose,
  IoOpenOutline,
  IoLogoGithub,
  IoCheckmarkCircle,
  IoChevronBack,
  IoChevronForward
} from "react-icons/io5";

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    setImageLoaded(false);
    setCurrentImageIndex(0);
  }, [project]);

  const nextImage = () => {
    if (project?.images) {
      setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      setImageLoaded(false);
    }
  };

  const prevImage = () => {
    if (project?.images) {
      setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      setImageLoaded(false);
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
    setImageLoaded(false);
  };

  if (!project) return null;

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.8, y: 50, transition: { duration: 0.2, ease: "easeIn" } },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.1, staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-y-auto flex justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-5xl my-auto modal-content content-card-glass mx-4"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/20 backdrop-blur-sm border border-white/10 text-white hover:bg-black/40 transition-all duration-200 hover:scale-110"
              aria-label="Close modal"
            >
              <IoClose size={24} />
            </button>

            <motion.div className="p-6 lg:p-8" variants={contentVariants} initial="hidden" animate="visible">
              
              {/* Project Image Gallery */}
              <motion.div
                className="relative w-full h-48 sm:h-64 lg:h-80 rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-gray-800 to-gray-900"
                variants={itemVariants}
              >
                <img
                  src={project.images?.[currentImageIndex] || project.image}
                  alt={`${project.title} - Image ${currentImageIndex + 1}`}
                  className={`w-full h-full object-cover ${imageLoaded ? "loaded" : "loading"}`}
                  onLoad={() => setImageLoaded(true)}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium capitalize bg-black/40 border border-white/20 rounded-full text-white">
                    {project.category}
                  </span>
                </div>

                {/* Image Counter */}
                {project.images?.length > 1 && (
                  <div className="absolute top-4 right-4 z-30">
                    <span className="px-2 py-1 text-xs font-medium bg-black/60 border border-white/20 rounded-full text-white">
                      {currentImageIndex + 1} / {project.images.length}
                    </span>
                  </div>
                )}

                {/* Navigation Arrows */}
                {project.images?.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-black/60 border border-white/20 text-white"
                      aria-label="Previous image"
                    >
                      <IoChevronBack size={16} className="sm:w-5 sm:h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-black/60 border border-white/20 text-white"
                      aria-label="Next image"
                    >
                      <IoChevronForward size={16} className="sm:w-5 sm:h-5" />
                    </button>
                  </>
                )}

                {/* Image Dots */}
                {project.images?.length > 1 && (
                  <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-30">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                          index === currentImageIndex
                            ? "bg-white scale-125"
                            : "bg-white/40 hover:bg-white/60"
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Project Info */}
              <div className="space-y-6">
                {/* Title */}
                <motion.div
                  className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                  variants={itemVariants}
                >
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gradient-yellow mb-2">
                      {project.title}
                    </h2>
                    <p className="text-gray-400 text-sm font-medium capitalize">
                      {project.category}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-400 to-yellow-400 text-black font-semibold rounded-lg hover:from-orange-500 hover:to-yellow-500 transition-all duration-200"
                    >
                      <IoOpenOutline size={16} /> Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200"
                    >
                      <IoLogoGithub size={16} /> GitHub
                    </a>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.div variants={itemVariants}>
                  <h3 className="text-lg font-semibold mb-3 text-white">About This Project</h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>
                </motion.div>

                {/* Tech Stack */}
                <motion.div variants={itemVariants}>
                  <h3 className="text-lg font-semibold mb-3 text-white">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Features */}
                <motion.div variants={itemVariants}>
                  <h3 className="text-lg font-semibold mb-4 text-white">Key Features</h3>
                  <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                    {project.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start gap-3 p-3 bg-white/5 border border-white/10 rounded-lg"
                        whileHover={{ x: 5 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <IoCheckmarkCircle className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Bottom Action Buttons */}
                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-400 to-yellow-400 text-black font-semibold rounded-lg hover:from-orange-500 hover:to-yellow-500 transition-all duration-200 hover:scale-105 hover:shadow-lg text-lg"
                  >
                    <IoOpenOutline size={20} />
                    View Live Project
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-105 text-lg"
                  >
                    <IoLogoGithub size={20} />
                    View Source Code
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
