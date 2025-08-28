// Image preloader utility for better performance
export class ImagePreloader {
  constructor() {
    this.cache = new Map();
    this.loadingPromises = new Map();
  }

  // Preload a single image
  preloadImage(src) {
    if (this.cache.has(src)) {
      return Promise.resolve(src);
    }

    if (this.loadingPromises.has(src)) {
      return this.loadingPromises.get(src);
    }

    const promise = new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => {
        this.cache.set(src, img);
        this.loadingPromises.delete(src);
        resolve(src);
      };

      img.onerror = () => {
        this.loadingPromises.delete(src);
        reject(new Error(`Failed to load image: ${src}`));
      };

      // Set loading attributes for better performance
      img.loading = "eager";
      img.decoding = "async";
      img.src = src;
    });

    this.loadingPromises.set(src, promise);
    return promise;
  }

  // Preload multiple images
  preloadImages(sources) {
    return Promise.allSettled(sources.map((src) => this.preloadImage(src)));
  }

  // Check if image is cached
  isCached(src) {
    return this.cache.has(src);
  }

  // Get cached image
  getCachedImage(src) {
    return this.cache.get(src);
  }

  // Clear cache
  clearCache() {
    this.cache.clear();
    this.loadingPromises.clear();
  }

  // Get cache size
  getCacheSize() {
    return this.cache.size;
  }
}

// Create a singleton instance
export const imagePreloader = new ImagePreloader();

// Preload critical images immediately
export const preloadCriticalImages = (imageSources) => {
  // Use requestIdleCallback for better performance
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => {
      imagePreloader.preloadImages(imageSources);
    });
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(() => {
      imagePreloader.preloadImages(imageSources);
    }, 100);
  }
};
