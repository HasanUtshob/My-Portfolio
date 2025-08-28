import { useState } from "react";
import { motion } from "framer-motion";
import {
  IoMailOutline,
  IoPhonePortraitOutline,
  IoLocationOutline,
  IoCopyOutline,
  IoCheckmarkOutline,
  IoLogoGithub,
  IoLogoLinkedin,
  IoLogoTwitter,
} from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";

const ContactCard = ({ icon, label, value, link, copyable = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyable || !value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = value;
      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        document.body.removeChild(textArea);
      }
    }
  };

  const cardContent = (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="relative group p-4 lg:p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
        animate={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Shimmer effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="relative z-10 flex items-center gap-4">
        {/* Icon container */}
        <motion.div
          whileHover={{ rotate: 5, scale: 1.1 }}
          className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg flex items-center justify-center text-white shadow-lg"
        >
          {icon}
        </motion.div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 mb-1 font-medium">{label}</p>
          <p className="text-white font-semibold truncate group-hover:text-orange-300 transition-colors duration-300">
            {value}
          </p>
        </div>

        {/* Copy button for copyable items */}
        {copyable && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleCopy();
            }}
            className="flex-shrink-0 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
          >
            {copied ? (
              <IoCheckmarkOutline className="text-green-400" size={16} />
            ) : (
              <IoCopyOutline size={16} />
            )}
          </motion.button>
        )}
      </div>

      {/* Hover indicator */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-500"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );

  // Wrap with link if provided
  if (link) {
    return (
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {cardContent}
      </motion.a>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {cardContent}
    </motion.div>
  );
};

// Social Media Links Component
export const SocialLinks = () => {
  const socialLinks = [
    {
      icon: <IoLogoGithub size={20} />,
      label: "GitHub",
      url: "https://github.com/HasanUtshob",
      color: "hover:text-gray-300",
    },
    {
      icon: <IoLogoLinkedin size={20} />,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/md-hasan-utshob/",
      color: "hover:text-blue-400",
    },
    {
      icon: <FaFacebook size={20} />,
      label: "Facebook",
      url: "https://www.facebook.com/Shahriahasanutshob/",
      color: "hover:text-sky-400",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex justify-center gap-4 mt-8"
    >
      {socialLinks.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-gray-400 ${social.color} transition-all duration-300 hover:shadow-lg hover:border-white/20`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          {social.icon}
        </motion.a>
      ))}
    </motion.div>
  );
};

// Contact Info Cards Container
export const ContactInfo = () => {
  const contactData = [
    {
      icon: <IoMailOutline size={20} />,
      label: "Email",
      value: "shutshob@gmail.com",
      link: "mailto:shutshob@gmail.com",
      copyable: true,
    },
    {
      icon: <IoPhonePortraitOutline size={20} />,
      label: "Phone",
      value: "+8801601949074",
      link: "tel:+8801601949074",
      copyable: true,
    },
    {
      icon: <IoLocationOutline size={20} />,
      label: "Location",
      value: "Jamalpur Sadar, Bangladesh",
      link: "https://maps.app.goo.gl/qZTLyUPB9tScjmJ79",
      copyable: false,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-4"
    >
      <h3 className="text-xl font-semibold text-white mb-6 text-center">
        Get In Touch
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contactData.map((contact, index) => (
          <motion.div
            key={contact.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ContactCard {...contact} />
          </motion.div>
        ))}
      </div>

      <SocialLinks />
    </motion.div>
  );
};

export default ContactCard;
