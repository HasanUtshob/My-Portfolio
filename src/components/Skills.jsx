import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillsData } from "../data/portfolioData";

const Skills = () => {
  const [skillsRef, skillsInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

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

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: (percentage) => ({
      width: `${percentage}%`,
      transition: { duration: 1.5, ease: "easeOut", delay: 0.5 },
    }),
  };

  const categories = [
    {
      key: "frontend",
      title: "Frontend Development",
      color: "from-blue-500 to-purple-600",
    },
    {
      key: "backend",
      title: "Backend Development",
      color: "from-green-500 to-teal-600",
    },
    {
      key: "tools",
      title: "Tools & Technologies",
      color: "from-orange-500 to-red-600",
    },
  ];

  return (
    <motion.section ref={skillsRef} className="mb-12 lg:mb-16 relative z-10">
      <motion.h3
        initial={{ opacity: 0, x: -30 }}
        animate={skillsInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-2xl lg:text-3xl mb-8 lg:mb-12 text-gradient-yellow font-semibold"
      >
        Technical Skills
      </motion.h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={skillsInView ? "visible" : "hidden"}
        className="space-y-10 lg:space-y-12"
      >
        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category.key}
            variants={categoryVariants}
            className="content-card-glass p-6 lg:p-8 relative overflow-hidden"
          >
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className={`w-4 h-4 rounded-full bg-gradient-to-r ${category.color}`}
              />
              <h4 className="text-xl lg:text-2xl font-semibold text-gradient-yellow">
                {category.title}
              </h4>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillsData[category.key].map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  variants={skillVariants}
                  className="group"
                >
                  {/* Skill Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <motion.span
                        className="text-2xl"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {skill.icon}
                      </motion.span>
                      <span
                        className="font-medium text-base lg:text-lg"
                        style={{ color: "var(--white-2)" }}
                      >
                        {skill.name}
                      </span>
                    </div>
                    <motion.span
                      className="text-sm font-semibold px-2 py-1 rounded-lg"
                      style={{
                        color: "var(--orange-yellow-crayola)",
                        background: "var(--orange-yellow-crayola)/10",
                      }}
                      initial={{ scale: 0 }}
                      animate={skillsInView ? { scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: 0.8 + skillIndex * 0.1,
                      }}
                    >
                      {skill.percentage}%
                    </motion.span>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div
                      className="w-full h-3 rounded-full overflow-hidden"
                      style={{ background: "var(--jet)" }}
                    >
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} relative overflow-hidden`}
                        variants={progressVariants}
                        custom={skill.percentage}
                        style={{ borderRadius: "inherit" }}
                      >
                        {/* Animated shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut",
                          }}
                        />
                      </motion.div>
                    </div>

                    {/* Glow effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-full opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-300`}
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.3 }}
                    />
                  </div>

                  {/* Skill level indicator */}
                  <div className="flex justify-between text-xs mt-2 opacity-70">
                    <span style={{ color: "var(--light-gray)" }}>Beginner</span>
                    <span style={{ color: "var(--light-gray)" }}>Expert</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Category background decoration */}
            <div
              className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${category.color} opacity-5 rounded-full blur-2xl`}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Overall skill summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={skillsInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-10 text-center"
      >
        <div className="content-card-glass p-6 lg:p-8">
          <h4 className="text-xl font-semibold mb-4 text-gradient-yellow">
            MERN Stack Expertise
          </h4>
          <p
            className="text-sm lg:text-base leading-relaxed max-w-2xl mx-auto"
            style={{ color: "var(--light-gray)" }}
          >
            Specialized in full-stack development with MongoDB, Express.js,
            React, and Node.js. Passionate about creating scalable, performant
            web applications with modern tools and best practices.
          </p>

          {/* Tech stack icons */}
          <div className="flex justify-center items-center gap-6 mt-6">
            {["🍃", "🚀", "⚛️", "🟢"].map((icon, index) => (
              <motion.div
                key={index}
                className="text-3xl"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut",
                }}
              >
                {icon}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Skills;
