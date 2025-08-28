// Google Maps utilities for lazy loading and performance optimization

// Lazy load Google Maps API
export const loadGoogleMapsAPI = (apiKey = null) => {
  return new Promise((resolve, reject) => {
    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      resolve(window.google.maps);
      return;
    }

    // Create script element
    const script = document.createElement("script");
    script.async = true;
    script.defer = true;

    // Use API key if provided, otherwise use basic embed
    if (apiKey) {
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    } else {
      // Fallback to iframe embed approach
      resolve(null);
      return;
    }

    script.onload = () => {
      if (window.google && window.google.maps) {
        resolve(window.google.maps);
      } else {
        reject(new Error("Google Maps API failed to load"));
      }
    };

    script.onerror = () => {
      reject(new Error("Failed to load Google Maps API"));
    };

    document.head.appendChild(script);
  });
};

// Custom map styles for dark theme
export const darkMapStyles = [
  {
    elementType: "geometry",
    stylers: [
      {
        color: "#1d2c4d",
      },
    ],
  },
  {
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#8ec3b9",
      },
    ],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#1a3646",
      },
    ],
  },
  {
    featureType: "administrative.country",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#4b6878",
      },
    ],
  },
  {
    featureType: "administrative.land_parcel",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#64779f",
      },
    ],
  },
  {
    featureType: "administrative.province",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#4b6878",
      },
    ],
  },
  {
    featureType: "landscape.man_made",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#334e87",
      },
    ],
  },
  {
    featureType: "landscape.natural",
    elementType: "geometry",
    stylers: [
      {
        color: "#023e58",
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [
      {
        color: "#283d6a",
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#6f9ba4",
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#1d2c4d",
      },
    ],
  },
  {
    featureType: "poi.park",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#023e58",
      },
    ],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#3C7680",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [
      {
        color: "#304a7d",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#98a5be",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#1d2c4d",
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [
      {
        color: "#2c6675",
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#255763",
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#b0d5ce",
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#023e58",
      },
    ],
  },
  {
    featureType: "transit",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#98a5be",
      },
    ],
  },
  {
    featureType: "transit",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#1d2c4d",
      },
    ],
  },
  {
    featureType: "transit.line",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#283d6a",
      },
    ],
  },
  {
    featureType: "transit.station",
    elementType: "geometry",
    stylers: [
      {
        color: "#3a4762",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [
      {
        color: "#0e1626",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#4e6d70",
      },
    ],
  },
];

// Create custom marker with animation
export const createCustomMarker = (map, position, title = "Location") => {
  if (!window.google || !window.google.maps) {
    return null;
  }

  // Custom marker icon (using SVG for better quality)
  const customIcon = {
    url:
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(`
      <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f59e0b;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill="url(#gradient)" stroke="#ffffff" stroke-width="2"/>
        <circle cx="20" cy="20" r="8" fill="#ffffff"/>
      </svg>
    `),
    scaledSize: new window.google.maps.Size(40, 40),
    anchor: new window.google.maps.Point(20, 20),
  };

  const marker = new window.google.maps.Marker({
    position: position,
    map: map,
    title: title,
    icon: customIcon,
    animation: window.google.maps.Animation.DROP,
  });

  // Add bounce animation on click
  marker.addListener("click", () => {
    marker.setAnimation(window.google.maps.Animation.BOUNCE);
    setTimeout(() => {
      marker.setAnimation(null);
    }, 2000);
  });

  return marker;
};

// Initialize map with custom styling
export const initializeMap = (container, options = {}) => {
  if (!window.google || !window.google.maps) {
    return null;
  }

  const defaultOptions = {
    zoom: 15,
    center: { lat: 24.922737, lng: 89.939915 }, // Default coordinates from original embed
    styles: darkMapStyles,
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    scaleControl: true,
    streetViewControl: false,
    rotateControl: false,
    fullscreenControl: true,
    gestureHandling: "cooperative",
    ...options,
  };

  const map = new window.google.maps.Map(container, defaultOptions);

  // Add custom marker
  createCustomMarker(map, defaultOptions.center, "My Location");

  return map;
};

// Intersection Observer for lazy loading
export const createMapObserver = (callback, options = {}) => {
  const defaultOptions = {
    root: null,
    rootMargin: "100px",
    threshold: 0.1,
    ...options,
  };

  return new IntersectionObserver(callback, defaultOptions);
};

// Fallback iframe configuration for when API is not available
export const getFallbackMapConfig = () => ({
  src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d904.5684796176059!2d89.93991498655663!3d24.922736846541603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fd7f1431dc618d%3A0xdcce5923992ddcc2!2z4Kaw4KeC4Kaq4Ka44Ka-IOCmueCmvuCmieCmnA!5e0!3m2!1sen!2sbd!4v1755004160481!5m2!1sen!2sbd",
  loading: "lazy",
  title: "Location Map",
  className:
    "w-full h-full border-0 rounded-xl transition-all duration-700 hover:scale-105",
});

// Debounced resize handler for map
export const createResizeHandler = (map) => {
  let resizeTimeout;

  return () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (map && window.google && window.google.maps) {
        window.google.maps.event.trigger(map, "resize");
      }
    }, 250);
  };
};

// Copy coordinates to clipboard
export const copyCoordinates = async (lat, lng) => {
  const coordinates = `${lat}, ${lng}`;

  try {
    await navigator.clipboard.writeText(coordinates);
    return { success: true, message: "Coordinates copied to clipboard!" };
  } catch {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = coordinates;
    document.body.appendChild(textArea);
    textArea.select();

    try {
      document.execCommand("copy");
      document.body.removeChild(textArea);
      return { success: true, message: "Coordinates copied to clipboard!" };
    } catch {
      document.body.removeChild(textArea);
      return { success: false, message: "Failed to copy coordinates" };
    }
  }
};
