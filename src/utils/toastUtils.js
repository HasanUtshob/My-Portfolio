import { useState } from "react";

// Custom hook for managing toasts
export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "info", options = {}) => {
    const id = Date.now() + Math.random();
    const toast = {
      id,
      message,
      type,
      duration: 4000,
      position: "top-right",
      ...options,
    };

    setToasts((prev) => [...prev, toast]);
    return id;
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const clearAllToasts = () => {
    setToasts([]);
  };

  // Convenience methods
  const success = (message, options = {}) =>
    addToast(message, "success", options);
  const error = (message, options = {}) => addToast(message, "error", options);
  const warning = (message, options = {}) =>
    addToast(message, "warning", options);
  const info = (message, options = {}) => addToast(message, "info", options);

  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
    success,
    error,
    warning,
    info,
  };
};
