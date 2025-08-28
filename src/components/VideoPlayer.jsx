import { useState, useRef, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoPlay,
  IoPause,
  IoVolumeHigh,
  IoVolumeMute,
  IoExpand,
  IoReload,
} from "react-icons/io5";
import {
  isYouTubeUrl,
  getYouTubeVideoId,
  createYouTubeIframeProps,
} from "../utils/videoUtils";

const VideoPlayer = memo(
  ({ videoUrl, title, onFullscreen, className = "" }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const [error, setError] = useState(null);

    const controlsTimeoutRef = useRef(null);

    // Check if this is a YouTube video
    const isYouTube = isYouTubeUrl(videoUrl);
    const youTubeVideoId = isYouTube ? getYouTubeVideoId(videoUrl) : null;

    useEffect(() => {
      // For YouTube videos, we don't need video element event listeners
      if (isYouTube) {
        setIsLoading(false);
        return;
      }

      const video = videoRef.current;
      if (!video) return;

      const handleLoadedMetadata = () => {
        setDuration(video.duration);
        setIsLoading(false);
      };

      const handleTimeUpdate = () => {
        setCurrentTime(video.currentTime);
      };

      const handleEnded = () => {
        setIsPlaying(false);
      };

      const handleError = () => {
        setError("Failed to load video");
        setIsLoading(false);
      };

      const handleLoadStart = () => {
        setIsLoading(true);
        setError(null);
      };

      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      video.addEventListener("timeupdate", handleTimeUpdate);
      video.addEventListener("ended", handleEnded);
      video.addEventListener("error", handleError);
      video.addEventListener("loadstart", handleLoadStart);

      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
        video.removeEventListener("timeupdate", handleTimeUpdate);
        video.removeEventListener("ended", handleEnded);
        video.removeEventListener("error", handleError);
        video.removeEventListener("loadstart", handleLoadStart);
      };
    }, [videoUrl, isYouTube]);

    const togglePlay = () => {
      const video = videoRef.current;
      if (!video) return;

      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    };

    const handleSeek = (e) => {
      const video = videoRef.current;
      if (!video) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newTime = (clickX / rect.width) * duration;
      video.currentTime = newTime;
      setCurrentTime(newTime);
    };

    const toggleMute = () => {
      const video = videoRef.current;
      if (!video) return;

      video.muted = !isMuted;
      setIsMuted(!isMuted);
    };

    const handleVolumeChange = (e) => {
      const video = videoRef.current;
      if (!video) return;

      const newVolume = parseFloat(e.target.value);
      video.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    };

    const toggleFullscreen = () => {
      if (onFullscreen) {
        onFullscreen();
      }
    };

    const formatTime = (time) => {
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    };

    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(controlsTimeoutRef.current);
      controlsTimeoutRef.current = setTimeout(() => {
        if (isPlaying) {
          setShowControls(false);
        }
      }, 3000);
    };

    const handleRestart = () => {
      const video = videoRef.current;
      if (!video) return;

      video.currentTime = 0;
      setCurrentTime(0);
      if (!isPlaying) {
        video.play();
        setIsPlaying(true);
      }
    };

    if (error) {
      return (
        <div
          className={`relative bg-gray-900 rounded-2xl overflow-hidden ${className}`}
        >
          <div className="flex items-center justify-center h-64 text-red-400">
            <div className="text-center">
              <div className="text-4xl mb-2">⚠️</div>
              <p>{error}</p>
            </div>
          </div>
        </div>
      );
    }

    // Render YouTube iframe
    if (isYouTube && youTubeVideoId) {
      const iframeProps = createYouTubeIframeProps(youTubeVideoId, {
        autoplay: 0,
        controls: 1,
        modestbranding: 1,
        rel: 0,
      });

      return (
        <motion.div
          className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${className}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* YouTube Iframe */}
          <iframe
            {...iframeProps}
            className="w-full h-full aspect-video"
            style={{ minHeight: "300px" }}
          />

          {/* Fullscreen Button for YouTube */}
          <motion.button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title="Open in fullscreen"
          >
            <IoExpand size={16} />
          </motion.button>
        </motion.div>
      );
    }

    // Render regular video player
    return (
      <motion.div
        className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isPlaying && setShowControls(false)}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Video Element */}
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full object-cover"
          onClick={togglePlay}
          poster={`https://via.placeholder.com/800x450/1a1a1a/ffffff?text=${encodeURIComponent(
            title
          )}`}
        />

        {/* Loading Spinner */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            >
              <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Play Button Overlay */}
        <AnimatePresence>
          {!isPlaying && !isLoading && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all duration-300"
            >
              <motion.div
                className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IoPlay size={32} className="text-black ml-1" />
              </motion.div>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Controls */}
        <AnimatePresence>
          {showControls && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-4"
            >
              {/* Progress Bar */}
              <div className="mb-4">
                <div
                  className="w-full h-2 bg-white/20 rounded-full cursor-pointer overflow-hidden"
                  onClick={handleSeek}
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Play/Pause */}
                  <motion.button
                    onClick={togglePlay}
                    className="text-white hover:text-yellow-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isPlaying ? <IoPause size={24} /> : <IoPlay size={24} />}
                  </motion.button>

                  {/* Restart */}
                  <motion.button
                    onClick={handleRestart}
                    className="text-white hover:text-yellow-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IoReload size={20} />
                  </motion.button>

                  {/* Volume */}
                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={toggleMute}
                      className="text-white hover:text-yellow-400 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isMuted || volume === 0 ? (
                        <IoVolumeMute size={20} />
                      ) : (
                        <IoVolumeHigh size={20} />
                      )}
                    </motion.button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-16 h-1 bg-white/20 rounded-full appearance-none cursor-pointer slider"
                    />
                  </div>

                  {/* Time Display */}
                  <span className="text-white text-sm font-mono">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Fullscreen */}
                <motion.button
                  onClick={toggleFullscreen}
                  className="text-white hover:text-yellow-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IoExpand size={20} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Styles */}
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #facc15;
            cursor: pointer;
            border: 2px solid #ffffff;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
          }

          .slider::-moz-range-thumb {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #facc15;
            cursor: pointer;
            border: 2px solid #ffffff;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
          }
        `}</style>
      </motion.div>
    );
  }
);

VideoPlayer.displayName = "VideoPlayer";

export default VideoPlayer;
