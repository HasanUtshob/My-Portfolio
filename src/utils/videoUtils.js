/**
 * Utility functions for video handling and YouTube integration
 */

/**
 * Checks if a URL is a YouTube video URL
 * @param {string} url - The video URL to check
 * @returns {boolean} - True if it's a YouTube URL
 */
export const isYouTubeUrl = (url) => {
  if (!url) return false;

  const youtubePatterns = [
    /^https?:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]+/,
    /^https?:\/\/(www\.)?youtube\.com\/embed\/[\w-]+/,
    /^https?:\/\/youtu\.be\/[\w-]+/,
    /^https?:\/\/(www\.)?youtube\.com\/v\/[\w-]+/,
  ];

  return youtubePatterns.some((pattern) => pattern.test(url));
};

/**
 * Extracts YouTube video ID from various YouTube URL formats
 * @param {string} url - The YouTube URL
 * @returns {string|null} - The video ID or null if not found
 */
export const getYouTubeVideoId = (url) => {
  if (!url) return null;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
};

/**
 * Converts any YouTube URL to proper embed format
 * @param {string} url - The YouTube URL
 * @returns {string} - The embed URL
 */
export const getYouTubeEmbedUrl = (url) => {
  const videoId = getYouTubeVideoId(url);
  if (!videoId) return url;

  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0`;
};

/**
 * Gets YouTube thumbnail URL from video ID
 * @param {string} videoId - The YouTube video ID
 * @param {string} quality - Thumbnail quality ('default', 'medium', 'high', 'standard', 'maxres')
 * @returns {string} - The thumbnail URL
 */
export const getYouTubeThumbnail = (videoId, quality = "maxresdefault") => {
  if (!videoId) return "";
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
};

/**
 * Creates YouTube iframe element with proper attributes
 * @param {string} videoId - The YouTube video ID
 * @param {Object} options - Configuration options
 * @returns {Object} - Iframe props object
 */
export const createYouTubeIframeProps = (videoId, options = {}) => {
  const {
    autoplay = 0,
    controls = 1,
    modestbranding = 1,
    rel = 0,
    showinfo = 0,
    fs = 1, // fullscreen
    cc_load_policy = 0,
    iv_load_policy = 3,
    ...customParams
  } = options;

  const params = new URLSearchParams({
    autoplay,
    controls,
    modestbranding,
    rel,
    showinfo,
    fs,
    cc_load_policy,
    iv_load_policy,
    ...customParams,
  });

  return {
    src: `https://www.youtube.com/embed/${videoId}?${params.toString()}`,
    title: "YouTube video player",
    frameBorder: "0",
    allow:
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
    allowFullScreen: true,
    loading: "lazy",
  };
};
