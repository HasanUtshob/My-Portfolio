import { useState, memo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  IoBookOutline,
  IoBriefcaseOutline,
  // IoTrophyOutline,
  IoRibbonOutline,
  IoStarOutline,
  IoGameControllerOutline,
  IoChevronDown,
  IoClose,
} from "react-icons/io5";
import {
  educationData,
  experienceData,
  extracurricularData,
  certificatesData,
  // awardsData,
} from "../data/portfolioData";
import Skills from "./Skills";

const Resume = memo(() => {
  const [collapsedSections, setCollapsedSections] = useState({
    education: true,
    experience: true,
    extracurricular: true,
    certificates: true,
    awards: true,
    skills: true,
  });

  const [selectedImage, setSelectedImage] = useState(null);

  const toggleSection = useCallback((section) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  const openImageModal = useCallback((image, title) => {
    setSelectedImage({ image, title });
  }, []);

  const closeImageModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const [headerRef, headerInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  const [educationRef, educationInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const [experienceRef, experienceInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const [extracurricularRef, extracurricularInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const [certificatesRef, certificatesInView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  // const [awardsRef, awardsInView] = useInView({
  //   threshold: 0.2,
  //   triggerOnce: true,
  // });

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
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
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-blue-500/20 to-purple-500/20 animate-pulse" />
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
          Resume
        </h2>
      </motion.header>

      <div className="relative z-10">
        {/* Education */}
        <motion.section
          ref={educationRef}
          variants={sectionVariants}
          initial="hidden"
          animate={educationInView ? "visible" : "hidden"}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("education")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-yellow-400 to-yellow-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <IoBookOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Education
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.education ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-yellow-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.education && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ol className="relative border-l-2 border-yellow-400 ml-6 space-y-10">
                  {educationData.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-yellow-400/40 hover:bg-white/20 transition-all duration-300"
                    >
                      {/* Timeline circle */}
                      <span className="absolute -left-6 top-8 w-5 h-5 bg-yellow-400 rounded-full border-4 border-white"></span>

                      <h4 className="text-xl lg:text-2xl font-semibold mb-1 text-white">
                        {item.title}
                      </h4>

                      <span className="inline-block mb-4 px-4 py-1 rounded-full bg-yellow-300/20 text-yellow-300 font-medium text-sm tracking-wide">
                        {item.period}
                      </span>

                      <p className="text-gray-300 leading-relaxed font-light whitespace-pre-line">
                        {item.description}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Experience */}
        <motion.section
          ref={experienceRef}
          variants={sectionVariants}
          initial="hidden"
          animate={experienceInView ? "visible" : "hidden"}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("experience")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-yellow-400 to-yellow-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <IoBriefcaseOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Experience
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.experience ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-yellow-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.experience && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ol className="relative border-l-2 border-yellow-400 ml-6 space-y-10">
                  {experienceData.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-yellow-400/40 hover:bg-white/20 transition-all duration-300"
                    >
                      {/* Timeline circle */}
                      <span className="absolute -left-6 top-8 w-5 h-5 bg-yellow-400 rounded-full border-4 border-white"></span>

                      <h4 className="text-xl lg:text-2xl font-semibold mb-1 text-white">
                        {item.title}
                      </h4>

                      <h5 className="text-yellow-300 font-semibold mb-1 tracking-wide">
                        {item.company}
                      </h5>

                      <span className="inline-block mb-4 px-4 py-1 rounded-full bg-yellow-300/20 text-yellow-300 font-medium text-sm tracking-wide">
                        {item.period}
                      </span>

                      <p className="text-gray-300 leading-relaxed font-light whitespace-pre-line">
                        {item.description}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Extra Curricular Activities */}
        <motion.section
          ref={extracurricularRef}
          variants={sectionVariants}
          initial="hidden"
          animate={extracurricularInView ? "visible" : "hidden"}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("extracurricular")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-purple-400 to-purple-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <IoGameControllerOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Extra Curricular Activities
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.extracurricular ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-purple-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.extracurricular && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ol className="relative border-l-2 border-purple-400 ml-6 space-y-10">
                  {extracurricularData.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-purple-400/40 hover:bg-white/20 transition-all duration-300"
                    >
                      {/* Timeline circle */}
                      <span className="absolute -left-6 top-8 w-5 h-5 bg-purple-400 rounded-full border-4 border-white"></span>

                      <h4 className="text-xl lg:text-2xl font-semibold mb-1 text-white">
                        {item.title}
                      </h4>

                      <h5 className="text-purple-300 font-semibold mb-1 tracking-wide">
                        {item.organization}
                      </h5>

                      <span className="inline-block mb-4 px-4 py-1 rounded-full bg-purple-300/20 text-purple-300 font-medium text-sm tracking-wide">
                        {item.period}
                      </span>

                      <p className="text-gray-300 leading-relaxed font-light mb-4">
                        {item.description}
                      </p>

                      {/* Achievements */}
                      <div className="flex flex-wrap gap-2">
                        {item.achievements.map((achievement, achIndex) => (
                          <span
                            key={achIndex}
                            className="px-3 py-1 bg-purple-500/20 text-purple-200 text-sm rounded-full border border-purple-400/30"
                          >
                            ✨ {achievement}
                          </span>
                        ))}
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Certificates */}
        <motion.section
          ref={certificatesRef}
          variants={sectionVariants}
          initial="hidden"
          animate={certificatesInView ? "visible" : "hidden"}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("certificates")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-blue-400 to-blue-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <IoRibbonOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Certificates
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.certificates ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-blue-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.certificates && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certificatesData.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-blue-400/40 hover:bg-white/20 transition-all duration-300 border border-blue-400/20"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div
                          className="w-full h-48 mb-4 rounded-lg overflow-hidden bg-blue-500/20 flex items-center justify-center cursor-pointer group relative"
                          onClick={() => openImageModal(cert.image, cert.title)}
                        >
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                              Click to view
                            </span>
                          </div>
                        </div>
                        <h4 className="text-lg font-semibold text-white mb-2">
                          {cert.title}
                        </h4>
                        <p className="text-blue-300 font-semibold mb-1">
                          {cert.issuer}
                        </p>
                        <p className="text-gray-400 text-sm">{cert.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Awards */}
        {/* <motion.section
          ref={awardsRef}
          variants={sectionVariants}
          initial="hidden"
          animate={awardsInView ? "visible" : "hidden"}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("awards")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-orange-400 to-orange-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <IoTrophyOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Awards & Recognition
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.awards ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-orange-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.awards && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {awardsData.map((award, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-orange-400/40 hover:bg-white/20 transition-all duration-300 border border-orange-400/20"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div
                          className="w-full h-48 mb-4 rounded-lg overflow-hidden bg-orange-500/20 flex items-center justify-center cursor-pointer group relative"
                          onClick={() =>
                            openImageModal(award.image, award.title)
                          }
                        >
                          <img
                            src={award.image}
                            alt={award.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                              Click to view
                            </span>
                          </div>
                        </div>
                        <h4 className="text-lg font-semibold text-white mb-2">
                          {award.title}
                        </h4>
                        <p className="text-orange-300 font-semibold mb-1">
                          {award.issuer}
                        </p>
                        <p className="text-gray-400 text-sm">{award.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section> */}

        {/* Skills Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="mb-16 lg:mb-20"
        >
          <motion.div
            className="flex items-center justify-between gap-4 mb-10 cursor-pointer"
            onClick={() => toggleSection("skills")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="icon-box bg-gradient-to-tr from-green-400 to-green-600 text-white p-3 rounded-full shadow-lg"
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <IoStarOutline size={24} />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-gradient-yellow tracking-wide">
                Skills
              </h3>
            </div>
            <motion.div
              animate={{ rotate: collapsedSections.skills ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-green-400"
            >
              <IoChevronDown size={24} />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {!collapsedSections.skills && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <Skills />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeImageModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-white/10 backdrop-blur-md rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeImageModal}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors duration-200"
              >
                <IoClose size={24} />
              </button>
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-semibold">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
});

Resume.displayName = "Resume";

export default Resume;
