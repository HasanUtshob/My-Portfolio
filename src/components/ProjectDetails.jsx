import { useState } from "react";
import { useNavigate, useLoaderData } from "react-router-dom";
import { motion } from "framer-motion";
import {
  IoArrowBack,
  IoOpenOutline,
  IoLogoGithub,
  IoCheckmarkCircle,
  IoPlayCircle,
} from "react-icons/io5";

import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiRedux,
  SiNextdotjs,
  SiFirebase,
} from "react-icons/si";

import VoyageSlider from "./VoyageSlider";
import VideoPlayer from "./VideoPlayer";
import VideoModal from "./VideoModal";

// Map tech names to icons (add or modify as needed)
const techIconMap = {
  React: <SiReact size={20} color="#61DBFB" />,
  NodeJS: <SiNodedotjs size={20} color="#3C873A" />,
  MongoDB: <SiMongodb size={20} color="#4DB33D" />,
  Tailwind: <SiTailwindcss size={20} color="#38B2AC" />,
  JavaScript: <SiJavascript size={20} color="#F7DF1E" />,
  TypeScript: <SiTypescript size={20} color="#3178C6" />,
  Express: <SiExpress size={20} color="#000000" />,
  Redux: <SiRedux size={20} color="#764ABC" />,
  NextJS: <SiNextdotjs size={20} color="#000000" />,
  Firebase: <SiFirebase size={20} color="#FFCA28" />,
};

const ProjectDetails = () => {
  const project = useLoaderData();
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("images"); // "images" or "video"

  const handleBack = () => {
    navigate(-1);
  };

  const openModal = (imgSrc) => {
    setModalImage(imgSrc);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImage(null);
  };

  const openVideoModal = () => {
    setVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
    >
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <motion.button
          onClick={handleBack}
          className="flex items-center gap-2 mb-8 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/25 transition-all duration-300 shadow-lg"
          whileHover={{ x: -6 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Go back to portfolio"
        >
          <IoArrowBack size={20} />
          Back to Portfolio
        </motion.button>

        {/* Project Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-wide mb-4"
            style={{
              backgroundSize: "200% 100%",
              animation: "gradientShimmer 3s infinite",
            }}
          >
            {project.title}
          </h1>
          <p className="text-xl text-gray-400 capitalize tracking-wide">
            {project.category}
          </p>
        </motion.div>

        {/* Media Gallery - Images and Video */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
              <div className="flex gap-2">
                <motion.button
                  onClick={() => setActiveTab("images")}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                    activeTab === "images"
                      ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg"
                      : "text-white hover:bg-white/10"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📸 Screenshots
                </motion.button>
                {project.videoUrl && (
                  <motion.button
                    onClick={() => setActiveTab("video")}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                      activeTab === "video"
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg"
                        : "text-white hover:bg-white/10"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IoPlayCircle size={20} />
                    Demo Video
                  </motion.button>
                )}
              </div>
            </div>
          </div>

          {/* Content based on active tab */}
          {activeTab === "images" ? (
            <VoyageSlider
              images={
                project.images && project.images.length > 0
                  ? project.images
                  : [project.image]
              }
              onImageClick={openModal}
            />
          ) : (
            project.videoUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
              >
                <VideoPlayer
                  videoUrl={project.videoUrl}
                  title={project.title}
                  onFullscreen={openVideoModal}
                  className="aspect-video"
                />
                <motion.div
                  className="text-center mt-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <p className="text-gray-400 text-sm">
                    Click the expand button to view in fullscreen
                  </p>
                </motion.div>
              </motion.div>
            )
          )}
        </motion.div>

        {/* Project Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left Column - About & Tech Stack */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* About Section */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/20">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-6 tracking-wide">
                About This Project
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/20">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-6 tracking-wide">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech, index) => (
                  <motion.span
                    key={index}
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500/25 to-purple-500/25 border border-blue-400/40 rounded-full text-blue-200 font-semibold tracking-wide cursor-default select-none"
                    whileHover={{ scale: 1.1, boxShadow: "0 0 10px #7f5af0" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {techIconMap[tech] || (
                      <span className="text-sm">{tech}</span>
                    )}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Features */}
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/20 max-h-[400px] overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-transparent"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-6 tracking-wide">
              Key Features
            </h2>
            <div className="space-y-5">
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white/5 border border-white/20 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-default"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                  whileHover={{
                    x: 8,
                    boxShadow: "0 5px 15px rgba(255, 255, 180, 0.3)",
                  }}
                >
                  <IoCheckmarkCircle
                    className="text-yellow-400 flex-shrink-0 mt-1"
                    size={22}
                  />
                  <p className="text-gray-300 leading-relaxed">{feature}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-black font-bold rounded-2xl text-lg hover:from-yellow-500 hover:via-yellow-400 hover:to-yellow-600 transition-shadow duration-300 shadow-lg"
            whileHover={{
              scale: 1.05,
              y: -2,
              boxShadow: "0 15px 30px rgba(255, 198, 50, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <IoOpenOutline size={24} />
            View Live Project
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-10 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold rounded-2xl text-lg hover:bg-white/25 transition-shadow duration-300 shadow-md"
            whileHover={{
              scale: 1.05,
              y: -2,
              boxShadow: "0 15px 30px rgba(255, 255, 255, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <IoLogoGithub size={24} />
            View Source Code
          </motion.a>
        </motion.div>
      </div>

      {/* Image Modal */}
      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50 p-4 cursor-pointer"
          onClick={closeModal}
          aria-label="Close image modal"
        >
          <motion.img
            src={modalImage}
            alt="Full view"
            className="max-w-full max-h-full rounded-2xl shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()} // prevent modal close on image click
          />
        </motion.div>
      )}

      {/* Video Modal */}
      <VideoModal
        isOpen={videoModalOpen}
        onClose={closeVideoModal}
        videoUrl={project.videoUrl}
        title={project.title}
      />

      {/* Extra CSS */}
      <style>{`
        @keyframes gradientShimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        /* Scrollbar Styling */
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        .scrollbar-thumb-yellow-400 {
          scrollbar-color: #facc15 transparent;
        }
        .scrollbar-thumb-yellow-400:hover {
          scrollbar-color: #d97706 transparent;
        }
        /* Webkit */
        .scrollbar-thin::-webkit-scrollbar {
          width: 8px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #facc15;
          border-radius: 9999px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: #d97706;
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectDetails;
