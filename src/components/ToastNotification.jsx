import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoInformationCircleOutline,
  IoWarningOutline,
  IoCloseOutline,
} from "react-icons/io5";

const ToastNotification = ({
  message,
  type = "info",
  duration = 4000,
  onClose,
  position = "top-right",
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return (
          <IoCheckmarkCircleOutline size={20} className="text-green-400" />
        );
      case "error":
        return <IoCloseCircleOutline size={20} className="text-red-400" />;
      case "warning":
        return <IoWarningOutline size={20} className="text-yellow-400" />;
      default:
        return (
          <IoInformationCircleOutline size={20} className="text-blue-400" />
        );
    }
  };

  const getColors = () => {
    switch (type) {
      case "success":
        return "border-green-400/30 bg-green-900/20";
      case "error":
        return "border-red-400/30 bg-red-900/20";
      case "warning":
        return "border-yellow-400/30 bg-yellow-900/20";
      default:
        return "border-blue-400/30 bg-blue-900/20";
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "top-4 left-4";
      case "top-center":
        return "top-4 left-1/2 -translate-x-1/2";
      case "top-right":
        return "top-4 right-4";
      case "bottom-left":
        return "bottom-4 left-4";
      case "bottom-center":
        return "bottom-4 left-1/2 -translate-x-1/2";
      case "bottom-right":
        return "bottom-4 right-4";
      default:
        return "top-4 right-4";
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`fixed z-50 ${getPositionClasses()}`}
        >
          <div
            className={`
            flex items-center gap-3 p-4 rounded-xl border backdrop-blur-md shadow-lg
            ${getColors()}
            max-w-sm min-w-[300px]
          `}
          >
            {/* Icon */}
            <div className="flex-shrink-0">{getIcon()}</div>

            {/* Message */}
            <div className="flex-1 text-white text-sm font-medium">
              {message}
            </div>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="flex-shrink-0 p-1 rounded-lg hover:bg-white/10 transition-colors duration-200"
            >
              <IoCloseOutline
                size={16}
                className="text-gray-400 hover:text-white"
              />
            </motion.button>

            {/* Progress bar */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-b-xl"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: duration / 1000, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Toast Container Component
export const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastNotification
            key={toast.id}
            {...toast}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastNotification;
