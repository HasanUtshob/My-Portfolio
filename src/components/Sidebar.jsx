import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoChevronDown,
  IoMailOutline,
  IoPhonePortraitOutline,
  IoCalendarOutline,
  IoLocationOutline,
  IoLogoFacebook,
  IoLogoWhatsapp,
} from "react-icons/io5";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const Sidebar = () => {
  const [isActive, setIsActive] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);

  const toggleSidebar = () => setIsActive(!isActive);
  const openImage = () => setIsImageOpen(true);
  const closeImage = () => setIsImageOpen(false);

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`content-card-glass mb-4 overflow-hidden transition-all duration-500 ease-in-out lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:mb-0 lg:z-10 ${
          isActive ? "max-h-[480px]" : "max-h-28"
        } max-w-full`}
        style={{ padding: "20px" }}
      >
        {/* Top section */}
        <div className="relative flex justify-start items-center gap-4 lg:flex-col">
          {/* Avatar - Clickable */}
          <figure
            className="relative rounded-[20px] lg:rounded-[30px] cursor-pointer w-[80px] lg:w-[120px] h-[80px] lg:h-[120px] overflow-hidden"
            onClick={openImage}
          >
            {/* Animated Background Circle */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at center, #ff7e5f, #feb47b, #ff7e5f)",
                filter: "blur(20px)",
                opacity: 0.7,
                zIndex: 0,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 0.9, 0.7],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Profile Image */}
            <img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="relative rounded-[20px] lg:rounded-[30px] object-cover w-full h-full z-10"
            />
          </figure>

          {/* Info */}
          <div className="lg:text-center flex-1 min-w-0">
            <h1
              className="text-lg font-medium truncate mb-2.5 lg:mb-4"
              style={{ color: "var(--white-2)" }}
              title={personalInfo.name}
            >
              {personalInfo.name}
            </h1>
            <p
              className="text-xs font-light px-3 py-1 rounded-lg lg:mx-auto"
              style={{
                color: "var(--white-1)",
                background: "var(--onyx)",
              }}
            >
              {personalInfo.title}
            </p>
          </div>

          {/* Mobile toggle button */}
          <button
            className="absolute -top-4 -right-4 text-sm p-2.5 lg:hidden z-20"
            style={{
              color: "var(--orange-yellow-crayola)",
              background: "var(--border-gradient-onyx)",
              boxShadow: "var(--shadow-2)",
              borderRadius: "0 15px",
            }}
            onClick={toggleSidebar}
            aria-label={isActive ? "Collapse sidebar" : "Expand sidebar"}
          >
            <IoChevronDown
              className={
                isActive ? "rotate-180 transition-transform duration-300" : ""
              }
            />
          </button>
        </div>

        {/* Expanded info */}
        <div
          className={`transition-all duration-500 ${
            isActive
              ? "opacity-100 visible"
              : "opacity-0 invisible lg:opacity-100 lg:visible"
          }`}
        >
          <div
            className="w-full h-px my-4 lg:my-8"
            style={{ background: "var(--jet)" }}
          ></div>

          {/* Contact list */}
          <ul className="grid grid-cols-1 gap-4 lg:gap-5 text-sm">
            <ContactItem
              icon={<IoMailOutline />}
              label="Email"
              value={personalInfo.email}
              link={`mailto:${personalInfo.email}`}
            />
            <ContactItem
              icon={<IoPhonePortraitOutline />}
              label="Phone"
              value={personalInfo.phone}
              link={`tel:${personalInfo.phone}`}
            />
            <ContactItem
              icon={<IoCalendarOutline />}
              label="Birthday"
              value={personalInfo.birthday}
            />
            <ContactItem
              icon={<IoLocationOutline />}
              label="Location"
              value={personalInfo.location}
            />
          </ul>

          {/* Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="my-4"
          >
            <motion.a
              href="https://drive.google.com/file/d/1RAQK3ICR4jGVapNbxQyZc_R6u8hm0R-r/view?usp=drive_link"
              download="Resume.pdf"
              className="btn-glass w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl font-medium text-sm group relative overflow-hidden"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="relative z-10 text-gradient-yellow group-hover:text-white transition-colors duration-300">
                Download Resume
              </span>
            </motion.a>
          </motion.div>

          {/* Social links */}
          <ul className="flex flex-wrap justify-center gap-4 px-2 py-2">
            <SocialLink
              icon={<IoLogoFacebook />}
              href={personalInfo.socialLinks.facebook}
              color="text-blue-400"
            />
            <SocialLink
              icon={<FaLinkedin />}
              href={personalInfo.socialLinks.linkdin}
              color="text-sky-400"
            />
            <SocialLink
              icon={<FaGithub />}
              href={personalInfo.socialLinks.github}
              color="text-pink-400"
            />
            <SocialLink
              icon={<IoLogoWhatsapp />}
              href={personalInfo.socialLinks.whatsapp}
              color="text-green-400"
            />
          </ul>
        </div>
      </motion.aside>

      {/* Fullscreen Image Modal */}
      <AnimatePresence>
        {isImageOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            <motion.img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="max-w-full max-h-full object-contain rounded-xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Contact item
const ContactItem = ({ icon, label, value, link }) => (
  <li className="flex items-center gap-4">
    <div className="icon-box">{icon}</div>
    <div className="truncate">
      <p
        className="text-xs uppercase mb-0.5"
        style={{ color: "var(--light-gray-70)" }}
      >
        {label}
      </p>
      {link ? (
        <a href={link} className="text-sm" style={{ color: "var(--white-2)" }}>
          {value}
        </a>
      ) : (
        <span className="text-sm" style={{ color: "var(--white-2)" }}>
          {value}
        </span>
      )}
    </div>
  </li>
);

// Social link
const SocialLink = ({ icon, href, color }) => (
  <motion.a
    href={href}
    className={`text-lg hover:scale-110 transition-all duration-300 ${color}`}
    whileHover={{ rotate: 5 }}
    whileTap={{ scale: 0.9 }}
    target="_blank"
    rel="noopener noreferrer"
  >
    {icon}
  </motion.a>
);

export default Sidebar;
