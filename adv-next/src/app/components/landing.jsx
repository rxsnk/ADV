"use client";

import { useEffect, useState } from "react";
import localFont from "next/font/local";
import "./landing.css";

const capellaBold = localFont({
  src: "../fonts/capellabold.ttf",
});

function Landing() {
  const wordmark = Array.from("GRAPHX");
  const [isExiting, setIsExiting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIsExiting(true), 1500);
    const removeTimer = window.setTimeout(() => setIsVisible(false), 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <section
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[300] flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
    >
      <h1
        aria-label="GRAPHX"
        className={`text-center text-6xl leading-none tracking-tight transition-transform duration-1000 ease-out motion-reduce:transition-none sm:text-8xl md:text-[150px] lg:text-[180px] ${
          isExiting ? "scale-105" : "scale-100"
        } landing-wordmark`}
        style={{ fontFamily: capellaBold.style.fontFamily }}
      >
        {wordmark.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            aria-hidden="true"
            className="landing-letter"
            style={{ animationDelay: `${index * 85}ms` }}
          >
            {letter}
          </span>
        ))}
      </h1>
    </section>
  );
}

export default Landing;