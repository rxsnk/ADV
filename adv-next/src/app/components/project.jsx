"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import localFont from "next/font/local";
import "./project.css";

const YapariTrial = localFont({
  src: "../fonts/YapariTrial-Regular.ttf",
});

const GlacialIndefference = localFont({
  src: "../fonts/GlacialIndifference-Bold.otf",
});

const posterDesigns = [
  {
    src: "/images/Design1.png",
    alt: "AI integration infographic poster",
    title: "AI Integration",
    category: "Infographic poster",
    description:
      "An informational poster exploring AI integration and its implications.",
  },
  {
    src: "/images/Design3.jpg",
    alt: "Vogue-inspired fashion poster",
    title: "Fashion Editorial",
    category: "Fashion poster",
    description:
      "A bold, editorial fashion layout with a Vogue-inspired visual style.",
  },
  {
    src: "/images/Design4.png",
    alt: "Champions team poster",
    title: "Champions",
    category: "Sports poster",
    description:
      "A team-focused poster celebrating a championship achievement.",
  },
  {
    src: "/images/Design5.jpg",
    alt: "Happy Teachers' Day poster",
    title: "Happy Teachers' Day",
    category: "Celebration poster",
    description: "A celebratory design created for Teachers' Day.",
  },
];

const logoDesigns = [
  {
    src: "/images/logoanim.mp4",
    alt: "Animated logo design",
    title: "Logo Animation",
    category: "3D logo",
    description: "A logo concept presented as a 3D animated design.",
    mediaType: "video",
  },
  {
    src: "/images/NSTP.mp4",
    alt: "NSTP video",
    title: "NSTP",
    category: "NSTP video",
    description: "An NSTP video project.",
    mediaType: "video",
  },
];

function Project() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [flippedCards, setFlippedCards] = useState({});
  const swipeStart = useRef(null);
  const suppressClickUntil = useRef(0);

  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  function renderImageCard(image) {
    const isFlipped = Boolean(flippedCards[image.src]);

    function toggleCard() {
      setFlippedCards((current) => ({
        ...current,
        [image.src]: !current[image.src],
      }));
    }

    function handlePointerDown(event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      swipeStart.current = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
      };
      if (event.target instanceof Element) {
        event.target.setPointerCapture(event.pointerId);
      }
    }

    function handlePointerUp(event) {
      if (!swipeStart.current || swipeStart.current.pointerId !== event.pointerId) {
        return;
      }

      const deltaX = event.clientX - swipeStart.current.x;
      const deltaY = event.clientY - swipeStart.current.y;
      swipeStart.current = null;

      if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) {
        return;
      }

      suppressClickUntil.current = Date.now() + 500;
      toggleCard();
    }

    function handleCardClick(event) {
      if (event.detail > 0 && Date.now() < suppressClickUntil.current) {
        suppressClickUntil.current = 0;
        return;
      }

      if (event.target.closest(".project-flip-card__action")) {
        return;
      }

      toggleCard();
    }

    return (
      <article
        key={image.src}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onClick={handleCardClick}
        className={`project-image-card project-flip-card relative aspect-[4/5] w-full ${
          isFlipped ? "project-flip-card--flipped" : ""
        }`}
      >
        <div className="project-flip-card__inner">
          <button
            type="button"
            aria-label={`Show details for ${image.title}`}
            aria-expanded={isFlipped}
            disabled={isFlipped}
            className="project-flip-card__face project-flip-card__front group"
          >
            {image.mediaType === "video" ? (
              <video
                src={image.src}
                aria-label={image.alt}
                loop
                muted
                playsInline
                preload="metadata"
                className="project-image-card__image h-full w-full object-cover"
              />
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                width={500}
                height={625}
                className="project-image-card__image h-full w-full object-cover"
              />
            )}
            <span className="project-image-card__caption absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-sm font-medium text-white opacity-100 md:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
              Tap or swipe for details
            </span>
          </button>

          <div
            aria-hidden={!isFlipped}
            className="project-flip-card__face project-flip-card__back"
          >
            <div>
              <p className="project-flip-card__category">{image.category}</p>
              <h4 className="project-flip-card__title">{image.title}</h4>
              <p className="project-flip-card__description">
                {image.description}
              </p>
            </div>
            <div className="project-flip-card__actions">
              <button
                type="button"
                onClick={() => setSelectedImage(image)}
                tabIndex={isFlipped ? 0 : -1}
                disabled={!isFlipped}
                className="project-flip-card__action project-flip-card__action--primary"
              >
                {image.mediaType === "video" ? "View full video" : "View full image"}
              </button>
              <button
                type="button"
                onClick={toggleCard}
                tabIndex={isFlipped ? 0 : -1}
                disabled={!isFlipped}
                className="project-flip-card__action"
              >
                Back to artwork
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section id="projects" className="mt-24 px-5 md:px-10 scroll-mt-24">
      <div className="mx-auto max-w-screen-2xl">
        <h2
          className="text-center text-[40px] md:text-[48px] mb-8 mt-70 tracking-wide scroll-reveal"
          style={{ fontFamily: YapariTrial.style.fontFamily }}
        >
          Recent Project Designs
        </h2>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <section aria-labelledby="poster-design-heading" className="scroll-reveal">
            <h3
              id="poster-design-heading"
              className="text-[38px] md:text-[42px] mb-4"
              style={{ fontFamily: GlacialIndefference.style.fontFamily }}
            >
              Poster Design
            </h3>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {posterDesigns.map(renderImageCard)}
            </div>
          </section>

          <section aria-labelledby="logo-animation-heading" className="scroll-reveal">
            <h3
              id="logo-animation-heading"
              className="text-[38px] md:text-[42px] mb-4"
              style={{ fontFamily: GlacialIndefference.style.fontFamily }}
            >
              Logo Animation
            </h3>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {logoDesigns.map(renderImageCard)}
            </div>
          </section>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size ${selectedImage.mediaType === "video" ? "video" : "image"}: ${selectedImage.alt}`}
        >
          <button
            type="button"
            className="absolute inset-0 cursor-zoom-out"
            aria-label="Close image viewer"
            onClick={() => setSelectedImage(null)}
          />
          <div className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3">
            <button
              type="button"
              autoFocus
              onClick={() => setSelectedImage(null)}
              className="self-end rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Close
            </button>
            <div className="relative h-[calc(100%-3rem)] w-full">
              {selectedImage.mediaType === "video" ? (
                <video
                  src={selectedImage.src}
                  aria-label={selectedImage.alt}
                  controls
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Project;
