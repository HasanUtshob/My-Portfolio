import { useEffect, useRef, useState, memo } from "react";
import { gsap } from "gsap";
import imagesLoaded from "imagesloaded";
import "./VoyageSlider.css";

const VoyageSlider = memo(({ images = [], onImageClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const cardsContainerRef = useRef(null);
  const appBgContainerRef = useRef(null);
  const cardInfosContainerRef = useRef(null);
  const loaderRef = useRef(null);
  const appRef = useRef(null);

  // Touch/Swipe state
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Prepare image data with titles - supports unlimited photos
  const imageData = images.map((img, index) => ({
    src: img,
    title: `Image ${index + 1} of ${images.length}`,
    location: "Project Gallery",
    description: `Click to view full size • ${images.length} photos total`,
  }));

  const handleCardClick = (imageSrc) => {
    if (onImageClick) {
      onImageClick(imageSrc);
    }
  };

  const getImageIndex = (offset) => {
    return (currentIndex + offset + images.length) % images.length;
  };

  const swapCards = (direction) => {
    if (!cardsContainerRef.current || !appBgContainerRef.current) return;

    const currentCardEl =
      cardsContainerRef.current.querySelector(".current--card");
    const previousCardEl =
      cardsContainerRef.current.querySelector(".previous--card");
    const nextCardEl = cardsContainerRef.current.querySelector(".next--card");

    const currentBgImageEl =
      appBgContainerRef.current.querySelector(".current--image");
    const previousBgImageEl =
      appBgContainerRef.current.querySelector(".previous--image");
    const nextBgImageEl =
      appBgContainerRef.current.querySelector(".next--image");

    if (!currentCardEl || !previousCardEl || !nextCardEl) return;

    changeInfo();
    swapCardsClass();

    removeCardEvents(currentCardEl);

    function swapCardsClass() {
      currentCardEl.classList.remove("current--card");
      previousCardEl.classList.remove("previous--card");
      nextCardEl.classList.remove("next--card");

      if (currentBgImageEl) currentBgImageEl.classList.remove("current--image");
      if (previousBgImageEl)
        previousBgImageEl.classList.remove("previous--image");
      if (nextBgImageEl) nextBgImageEl.classList.remove("next--image");

      currentCardEl.style.zIndex = "50";
      if (currentBgImageEl) currentBgImageEl.style.zIndex = "-2";

      if (direction === "right") {
        previousCardEl.style.zIndex = "20";
        nextCardEl.style.zIndex = "30";
        if (nextBgImageEl) nextBgImageEl.style.zIndex = "-1";

        currentCardEl.classList.add("previous--card");
        previousCardEl.classList.add("next--card");
        nextCardEl.classList.add("current--card");

        if (currentBgImageEl) currentBgImageEl.classList.add("previous--image");
        if (previousBgImageEl) previousBgImageEl.classList.add("next--image");
        if (nextBgImageEl) nextBgImageEl.classList.add("current--image");

        setCurrentIndex((prev) => (prev + 1) % images.length);
      } else if (direction === "left") {
        previousCardEl.style.zIndex = "30";
        nextCardEl.style.zIndex = "20";
        if (previousBgImageEl) previousBgImageEl.style.zIndex = "-1";

        currentCardEl.classList.add("next--card");
        previousCardEl.classList.add("current--card");
        nextCardEl.classList.add("previous--card");

        if (currentBgImageEl) currentBgImageEl.classList.add("next--image");
        if (previousBgImageEl)
          previousBgImageEl.classList.add("current--image");
        if (nextBgImageEl) nextBgImageEl.classList.add("previous--image");

        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    }
  };

  const changeInfo = () => {
    // Simplified since we're hiding text overlays
    const prevBtn = appRef.current?.querySelector(".btn--left");
    const nextBtn = appRef.current?.querySelector(".btn--right");

    gsap
      .timeline()
      .to([prevBtn, nextBtn], {
        duration: 0.2,
        opacity: 0.5,
        pointerEvents: "none",
      })
      .call(() => initCardEvents())
      .to([prevBtn, nextBtn], {
        duration: 0.2,
        opacity: 1,
        pointerEvents: "all",
      });
  };

  const updateCard = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const centerPosition = {
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    };
    let angle = Math.atan2(e.pageX - centerPosition.x, 0) * (35 / Math.PI);
    gsap.set(card, {
      "--current-card-rotation-offset": `${angle}deg`,
    });

    if (cardInfosContainerRef.current) {
      const currentInfoEl =
        cardInfosContainerRef.current.querySelector(".current--info");
      if (currentInfoEl) {
        gsap.set(currentInfoEl, {
          rotateY: `${angle}deg`,
        });
      }
    }
  };

  const resetCardTransforms = (e) => {
    const card = e.currentTarget;
    if (cardInfosContainerRef.current) {
      const currentInfoEl =
        cardInfosContainerRef.current.querySelector(".current--info");
      gsap.set(card, {
        "--current-card-rotation-offset": 0,
      });
      if (currentInfoEl) {
        gsap.set(currentInfoEl, {
          rotateY: 0,
        });
      }
    }
  };

  const initCardEvents = () => {
    if (!cardsContainerRef.current) return;
    const currentCardEl =
      cardsContainerRef.current.querySelector(".current--card");
    if (currentCardEl) {
      currentCardEl.addEventListener("pointermove", updateCard);
      currentCardEl.addEventListener("pointerout", resetCardTransforms);
    }
  };

  const removeCardEvents = (card) => {
    if (card) {
      card.removeEventListener("pointermove", updateCard);
    }
  };

  const init = () => {
    if (!cardsContainerRef.current || !cardInfosContainerRef.current) return;

    let tl = gsap.timeline();

    tl.to(cardsContainerRef.current.children, {
      delay: 0.15,
      duration: 0.5,
      stagger: {
        ease: "power4.inOut",
        from: "right",
        amount: 0.1,
      },
      "--card-translateY-offset": "0%",
    })
      .to(
        cardInfosContainerRef.current
          .querySelector(".current--info")
          ?.querySelectorAll(".text"),
        {
          delay: 0.5,
          duration: 0.4,
          stagger: 0.1,
          opacity: 1,
          translateY: 0,
        }
      )
      .to(
        [
          appRef.current?.querySelector(".btn--left"),
          appRef.current?.querySelector(".btn--right"),
        ],
        {
          duration: 0.4,
          opacity: 1,
          pointerEvents: "all",
        },
        "-=0.4"
      );
  };

  const waitForImages = () => {
    if (!appRef.current || images.length === 0) {
      setIsLoading(false);
      return;
    }

    const imageElements = [...appRef.current.querySelectorAll("img")];
    const totalImages = imageElements.length;
    let loadedImages = 0;

    if (totalImages === 0) {
      setIsLoading(false);
      return;
    }

    // Set initial states
    if (cardsContainerRef.current) {
      gsap.set(cardsContainerRef.current.children, {
        "--card-translateY-offset": "100vh",
      });
    }

    if (cardInfosContainerRef.current) {
      const currentInfo =
        cardInfosContainerRef.current.querySelector(".current--info");
      if (currentInfo) {
        gsap.set(currentInfo.querySelectorAll(".text"), {
          translateY: "40px",
          opacity: 0,
        });
      }
    }

    const prevBtn = appRef.current.querySelector(".btn--left");
    const nextBtn = appRef.current.querySelector(".btn--right");
    gsap.set([prevBtn, nextBtn], {
      pointerEvents: "none",
      opacity: "0",
    });

    imageElements.forEach((image) => {
      imagesLoaded(image, (instance) => {
        if (instance.isComplete) {
          loadedImages++;
          let loadProgress = loadedImages / totalImages;

          if (loaderRef.current) {
            gsap.to(loaderRef.current, {
              duration: 1,
              scaleX: loadProgress,
              backgroundColor: `hsl(${loadProgress * 120}, 100%, 50%)`,
            });
          }

          if (totalImages === loadedImages) {
            setTimeout(() => {
              setIsLoading(false);
              init();
            }, 800);
          }
        }
      });
    });
  };

  // Touch/Swipe functionality
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      swapCards("right"); // Swipe left = next image
    } else if (isRightSwipe) {
      swapCards("left"); // Swipe right = previous image
    }
  };

  // All useEffect hooks must be called before any early returns
  useEffect(() => {
    if (images.length > 0) {
      waitForImages();
    }
  }, [images]);

  useEffect(() => {
    initCardEvents();
  }, [currentIndex]);

  // Cleanup event listeners on unmount
  useEffect(() => {
    return () => {
      if (cardsContainerRef.current) {
        const cards = cardsContainerRef.current.querySelectorAll(".card");
        cards.forEach((card) => {
          removeCardEvents(card);
        });
      }
    };
  }, []);

  // Handle empty images array
  if (images.length === 0) {
    return (
      <div className="voyage-slider-empty">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-2">📷</div>
          <p>No images to display</p>
        </div>
      </div>
    );
  }

  // Handle single image case
  if (images.length === 1) {
    return (
      <div className="voyage-slider-wrapper single-image">
        <div className="app" ref={appRef}>
          <div className="cardList">
            <div className="cards__wrapper single-card" ref={cardsContainerRef}>
              <div
                className="card current--card"
                onClick={() => handleCardClick(images[0])}
              >
                <div className="card__image">
                  <img src={images[0]} alt="Project image" />
                </div>
              </div>
            </div>
          </div>

          <div className="infoList">
            <div className="info__wrapper" ref={cardInfosContainerRef}>
              <div className="info current--info">
                <h1 className="text name">Single Image</h1>
                <h4 className="text location">Project Gallery</h4>
                <p className="text description">Click to view full size</p>
              </div>
            </div>
          </div>

          <div className="app__bg" ref={appBgContainerRef}>
            <div className="app__bg__image current--image">
              <img src={images[0]} alt="Background" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="voyage-slider-wrapper">
      {isLoading && (
        <div className="loading__wrapper">
          <div className="loader--text">Loading...</div>
          <div className="loader">
            <span ref={loaderRef}></span>
          </div>
        </div>
      )}

      <div
        className="app"
        ref={appRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="cardList">
          <button
            className="cardList__btn btn btn--left"
            onClick={() => swapCards("left")}
            aria-label="Previous image"
          >
            <div className="icon">
              <svg>
                <use xlinkHref="#arrow-left"></use>
              </svg>
            </div>
          </button>

          <div className="cards__wrapper" ref={cardsContainerRef}>
            <div
              className="card current--card"
              onClick={() => handleCardClick(images[getImageIndex(0)])}
            >
              <div className="card__image">
                <img
                  src={images[getImageIndex(0)]}
                  alt={`Project image ${getImageIndex(0) + 1}`}
                />
              </div>
            </div>

            <div
              className="card next--card"
              onClick={() => handleCardClick(images[getImageIndex(1)])}
            >
              <div className="card__image">
                <img
                  src={images[getImageIndex(1)]}
                  alt={`Project image ${getImageIndex(1) + 1}`}
                />
              </div>
            </div>

            <div
              className="card previous--card"
              onClick={() => handleCardClick(images[getImageIndex(-1)])}
            >
              <div className="card__image">
                <img
                  src={images[getImageIndex(-1)]}
                  alt={`Project image ${getImageIndex(-1) + 1}`}
                />
              </div>
            </div>
          </div>

          <button
            className="cardList__btn btn btn--right"
            onClick={() => swapCards("right")}
            aria-label="Next image"
          >
            <div className="icon">
              <svg>
                <use xlinkHref="#arrow-right"></use>
              </svg>
            </div>
          </button>
        </div>

        <div className="infoList">
          <div className="info__wrapper" ref={cardInfosContainerRef}>
            <div className="info current--info">
              <h1 className="text name">
                {imageData[getImageIndex(0)]?.title ||
                  `Image ${getImageIndex(0) + 1}`}
              </h1>
              <h4 className="text location">
                {imageData[getImageIndex(0)]?.location || "Project Gallery"}
              </h4>
              <p className="text description">
                {imageData[getImageIndex(0)]?.description ||
                  "Click to view full size"}
              </p>
            </div>

            <div className="info next--info">
              <h1 className="text name">
                {imageData[getImageIndex(1)]?.title ||
                  `Image ${getImageIndex(1) + 1}`}
              </h1>
              <h4 className="text location">
                {imageData[getImageIndex(1)]?.location || "Project Gallery"}
              </h4>
              <p className="text description">
                {imageData[getImageIndex(1)]?.description ||
                  "Click to view full size"}
              </p>
            </div>

            <div className="info previous--info">
              <h1 className="text name">
                {imageData[getImageIndex(-1)]?.title ||
                  `Image ${getImageIndex(-1) + 1}`}
              </h1>
              <h4 className="text location">
                {imageData[getImageIndex(-1)]?.location || "Project Gallery"}
              </h4>
              <p className="text description">
                {imageData[getImageIndex(-1)]?.description ||
                  "Click to view full size"}
              </p>
            </div>
          </div>
        </div>

        <div className="app__bg" ref={appBgContainerRef}>
          <div className="app__bg__image current--image">
            <img src={images[getImageIndex(0)]} alt="Background" />
          </div>
          <div className="app__bg__image next--image">
            <img src={images[getImageIndex(1)]} alt="Background" />
          </div>
          <div className="app__bg__image previous--image">
            <img src={images[getImageIndex(-1)]} alt="Background" />
          </div>
        </div>
      </div>

      <svg className="icons" style={{ display: "none" }}>
        <symbol
          id="arrow-left"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <polyline
            points="328 112 184 256 328 400"
            style={{
              fill: "none",
              stroke: "#fff",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "48px",
            }}
          />
        </symbol>
        <symbol
          id="arrow-right"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <polyline
            points="184 112 328 256 184 400"
            style={{
              fill: "none",
              stroke: "#fff",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "48px",
            }}
          />
        </symbol>
      </svg>
    </div>
  );
});

VoyageSlider.displayName = "VoyageSlider";

export default VoyageSlider;
