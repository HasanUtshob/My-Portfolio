import { useState, useRef, useEffect, memo } from "react";
import { motion } from "framer-motion";

const LazyImage = memo(
  ({
    src,
    alt,
    className = "",
    placeholder = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMmEyYTJhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkxvYWRpbmcuLi48L3RleHQ+PC9zdmc+",
    onClick,
    loading = "lazy",
  }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [error, setError] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        },
        {
          rootMargin: "50px",
          threshold: 0.1,
        }
      );

      if (imgRef.current) {
        observer.observe(imgRef.current);
      }

      return () => observer.disconnect();
    }, []);

    const handleLoad = () => {
      setIsLoaded(true);
      setError(false);
    };

    const handleError = () => {
      setError(true);
      setIsLoaded(false);
    };

    return (
      <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
        {/* Placeholder */}
        {!isLoaded && !error && (
          <motion.div
            className="absolute inset-0 bg-gray-800 flex items-center justify-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: isLoaded ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
          </motion.div>
        )}

        {/* Error state */}
        {error && (
          <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-2xl mb-2">📷</div>
              <p className="text-sm">Failed to load</p>
            </div>
          </div>
        )}

        {/* Actual image */}
        {isInView && (
          <motion.img
            src={src}
            alt={alt}
            loading={loading}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={handleLoad}
            onError={handleError}
            onClick={onClick}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{
              opacity: isLoaded ? 1 : 0,
              scale: isLoaded ? 1 : 1.1,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        )}
      </div>
    );
  }
);

LazyImage.displayName = "LazyImage";

export default LazyImage;
