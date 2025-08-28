import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TypeAnimation } from "react-type-animation";
import { IoEyeOutline, IoClose } from "react-icons/io5";
import { aboutData, servicesData } from "../data/portfolioData";
import { FaChessKnight } from "react-icons/fa";

const About = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const [headerRef, headerInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [servicesRef, servicesInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [testimonialsRef, testimonialsInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [clientsRef, clientsInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsTypingComplete(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const openModal = (testimonial) => {
    setSelectedTestimonial(testimonial);
  };

  const closeModal = () => {
    setSelectedTestimonial(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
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
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-purple-500/20 to-blue-500/20 animate-pulse" />
      </div>

      {/* Header with typing animation */}
      <motion.header
        ref={headerRef}
        initial={{ opacity: 0, x: -50 }}
        animate={headerInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10"
      >
        <h2 className="article-title text-3xl lg:text-4xl font-bold mb-6 lg:mb-8 text-gradient-yellow">
          <TypeAnimation
            sequence={[
              "About me",
              2000,
              "Creative Developer",
              2000,
              "UI/UX Designer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="inline-block"
          />
        </h2>
      </motion.header>

      {/* About Text with staggered animation */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate={headerInView ? "visible" : "hidden"}
        className="mb-12 lg:mb-14 relative z-10"
      >
        {aboutData.description.map((paragraph, index) => (
          <motion.p
            key={index}
            variants={itemVariants}
            className="text-base lg:text-lg font-light leading-relaxed mb-6 relative"
            style={{ color: "var(--light-gray)" }}
          >
            <span className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-orange-400 to-transparent opacity-30" />
            {paragraph}
          </motion.p>
        ))}
      </motion.section>

      {/* Services with enhanced animations */}
      <motion.section
  ref={servicesRef}
  className="mb-12 lg:mb-16 relative z-10"
>
  <motion.h3
    initial={{ opacity: 0, x: -30 }}
    animate={servicesInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.6 }}
    className="text-3xl lg:text-4xl mb-10 font-extrabold tracking-tight text-gradient-yellow"
  >
    What I&apos;m Doing
  </motion.h3>

  <motion.ul
    variants={containerVariants}
    initial="hidden"
    animate={servicesInView ? "visible" : "hidden"}
    className="grid grid-cols-1 gap-8 lg:grid-cols-2"
  >
    {servicesData.map((service, index) => (
      <motion.li
        key={index}
        variants={itemVariants}
        whileHover={{
          scale: 1.04,
          y: -6,
          transition: { duration: 0.3, ease: "easeInOut" },
        }}
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 shadow-lg shadow-orange-500/20 hover:shadow-purple-500/30 cursor-pointer transition-shadow duration-300"
        aria-label={service.title}
        tabIndex={0}
        role="button"
      >
        <div className="flex items-start gap-6">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.15 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex-shrink-0 rounded-full bg-gradient-to-tr from-orange-400 to-purple-600 p-4 shadow-md shadow-orange-600/30"
          >
            <img
              src={service.icon}
              alt={`${service.title} icon`}
              width={32}
              height={32}
              className="block"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          <div>
            <h4 className="text-xl font-semibold text-gradient-yellow mb-3 leading-tight">
              {service.title}
            </h4>
            <p className="text-base font-light leading-relaxed text-gray-300 transition-colors duration-300 group-hover:text-gray-100">
              {service.description}
            </p>
          </div>
        </div>

        {/* Subtle glowing border on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent group-hover:border-gradient-yellow transition-colors duration-300" />
      </motion.li>
    ))}
  </motion.ul>
</motion.section>

    </motion.article>
  );
};

export default About;
