import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IoPaperPlane, IoMapOutline } from "react-icons/io5";
import emailjs from "emailjs-com";
import LoadingSpinner from "./LoadingSpinner";
import { ContactInfo } from "./ContactCard";
import { ToastContainer } from "./ToastNotification";
import { useToast } from "../utils/toastUtils";
import { debounce } from "../utils/lazyLoad";
import {
  loadGoogleMapsAPI,
  initializeMap,
  createMapObserver,
  getFallbackMapConfig,
  createResizeHandler,
} from "../utils/mapUtils";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const observerRef = useRef(null);

  const toast = useToast();

  // Auto-save form data to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("contact-form-data");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed);
      } catch {
        // Ignore invalid saved data
      }
    }
  }, []);

  // Debounced form data saving
  const debouncedSave = debounce((data) => {
    localStorage.setItem("contact-form-data", JSON.stringify(data));
  }, 500);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // Save to localStorage
    debouncedSave(newFormData);

    const isValid =
      newFormData.fullname.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newFormData.email) &&
      newFormData.message.trim();
    setIsFormValid(!!isValid);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isFormValid && !isSubmitting) {
      setIsSubmitting(true);

      try {
        await emailjs.send(
          "service_6ca1ky7", // your EmailJS service ID
          "template_wbgv7da", // your EmailJS template ID
          formData,
          "6iFM80ddjK7dTCaN2" // your EmailJS public key
        );

        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({ fullname: "", email: "", message: "" });
        setIsFormValid(false);
        localStorage.removeItem("contact-form-data");
      } catch {
        toast.error(
          "Failed to send message. Please try again or contact me directly."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Initialize map when it becomes visible
  const initMap = async () => {
    if (!mapContainerRef.current || mapLoaded) return;

    try {
      setShowMap(true);

      // Try to load Google Maps API (will fallback to iframe if no API key)
      const maps = await loadGoogleMapsAPI();

      if (maps && mapContainerRef.current) {
        // Initialize custom Google Map
        mapInstanceRef.current = initializeMap(mapContainerRef.current);

        // Add resize handler
        const resizeHandler = createResizeHandler(mapInstanceRef.current);
        window.addEventListener("resize", resizeHandler);

        setMapLoaded(true);
        toast.info("Interactive map loaded!", { duration: 2000 });
      } else {
        // Fallback to iframe
        setMapError(true);
      }
    } catch {
      setMapError(true);
    }
  };

  // Set up intersection observer for lazy loading
  useEffect(() => {
    if (!mapContainerRef.current) return;

    observerRef.current = createMapObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !mapLoaded && !mapError) {
            initMap();
          }
        });
      },
      { rootMargin: "50px" }
    );

    observerRef.current.observe(mapContainerRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [mapLoaded, mapError]);

  const fallbackMapConfig = getFallbackMapConfig();

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative p-6 lg:p-10 bg-gradient-to-br from-[#0f0f0f] via-[#151515] to-[#0f0f0f] rounded-2xl shadow-2xl border border-gray-800 overflow-hidden"
      >
        {/* Enhanced animated background */}
        <motion.div
          className="absolute -top-20 -left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, -20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 30, 0],
            y: [0, -20, 20, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"
          animate={{
            rotate: [0, 360],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Header with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center my-12 relative z-10"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-orange-400 via-yellow-500 to-orange-600 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from
            you. Drop me a message and let's create something amazing together!
          </p>
        </motion.div>

        {/* Contact Information Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 relative z-10"
        >
          <ContactInfo />
        </motion.div>

        {/* Enhanced Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12 relative z-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="p-2 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg"
            >
              <IoMapOutline size={24} className="text-white" />
            </motion.div>
            <h3 className="text-2xl font-semibold text-white">Find Me Here</h3>
          </div>

          <motion.div
            ref={mapContainerRef}
            whileHover={{ scale: 1.01 }}
            className="relative h-64 lg:h-96 overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg group"
          >
            {!showMap && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full"
                />
                <span className="ml-3 text-gray-300">
                  Loading interactive map...
                </span>
              </div>
            )}

            {mapError && (
              <iframe
                {...fallbackMapConfig}
                className={`${fallbackMapConfig.className} filter grayscale hover:grayscale-0`}
              />
            )}

            {/* Map loading overlay */}
            {showMap && !mapLoaded && !mapError && (
              <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center">
                <LoadingSpinner size="medium" />
              </div>
            )}

            {/* Interactive map container */}
            {showMap && !mapError && <div className="w-full h-full" />}

            {/* Map overlay with info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-lg p-3 text-white text-sm"
            >
              <p className="font-medium">Jamalpur, Bangladesh</p>
              <p className="text-gray-300">Available for remote work</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"
            >
              <IoPaperPlane size={24} className="text-white" />
            </motion.div>
            <h3 className="text-2xl font-semibold text-white">
              Send a Message
            </h3>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                <input
                  type="text"
                  name="fullname"
                  placeholder="Full name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  className="w-full p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                  required
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-500"
                  initial={{ width: 0 }}
                  animate={{ width: formData.fullname ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }} className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                  required
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-500"
                  initial={{ width: 0 }}
                  animate={{ width: formData.email ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </div>

            <motion.div whileFocus={{ scale: 1.01 }} className="relative">
              <textarea
                name="message"
                placeholder="Your message... Tell me about your project or just say hello!"
                value={formData.message}
                onChange={handleInputChange}
                rows="6"
                className="w-full p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 resize-none hover:bg-white/10"
                required
              />
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-500"
                initial={{ width: 0 }}
                animate={{ width: formData.message ? "100%" : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <motion.button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              whileHover={
                isFormValid && !isSubmitting ? { scale: 1.05, y: -2 } : {}
              }
              whileTap={isFormValid && !isSubmitting ? { scale: 0.95 } : {}}
              className={`relative overflow-hidden flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg min-w-[160px] ${
                isFormValid && !isSubmitting
                  ? "bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-600 hover:shadow-orange-500/25 text-white"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`}
            >
              {/* Button shimmer effect */}
              {isFormValid && !isSubmitting && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: [-100, 300] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              )}

              <div className="relative z-10 flex items-center gap-3">
                {isSubmitting ? (
                  <LoadingSpinner size="small" showText={false} />
                ) : (
                  <motion.div
                    whileHover={{ rotate: 15 }}
                    transition={{ duration: 0.2 }}
                  >
                    <IoPaperPlane size={20} />
                  </motion.div>
                )}
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              </div>
            </motion.button>
          </form>
        </motion.div>
      </motion.article>

      {/* Toast Container */}
      <ToastContainer toasts={toast.toasts} removeToast={toast.removeToast} />
    </>
  );
};

export default Contact;
