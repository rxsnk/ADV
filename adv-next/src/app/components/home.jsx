"use client";

import React from "react";
import Image from "next/image";
import localFont from "next/font/local";
import "./home.css";

const capellaBold = localFont({
  src: "../fonts/capellabold.ttf",
});

const YapariTrial = localFont({
  src: "../fonts/YapariTrial-Regular.ttf",
});

function Home() {
  function handlePointerMove(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      return;
    }

    const pointerX = ((event.clientX - bounds.left) / bounds.width) * 100;
    const pointerY = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty("--pointer-x", `${pointerX}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${pointerY}%`);
  }

  return (
    <div id="home" className="home relative scroll-mt-24">
      <div
        className="home-image-interactive"
        onPointerMove={handlePointerMove}
      >
        <Image
          src="/images/R.png"
          alt="profile"
          width={1600}
          height={600}
          priority
          className="home-image-interactive__source"
        />
        <Image
          src="/images/R.png"
          alt=""
          aria-hidden="true"
          width={1600}
          height={600}
          className="home-image-interactive__glitch-layer home-image-interactive__glitch-layer--blue"
        />
        <Image
          src="/images/R.png"
          alt=""
          aria-hidden="true"
          width={1600}
          height={600}
          className="home-image-interactive__glitch-layer home-image-interactive__glitch-layer--pink"
        />
      </div>

      <div className="home-hero-content relative z-2 mx-auto mt-8 w-full px-5 text-center text-white">
        <h1
          className="home-title-lit home-hero-heading--primary text-[clamp(3rem,12vw,5rem)] leading-none"
          style={{ fontFamily: capellaBold.style.fontFamily }}
        >
          GRAPHX
        </h1>
        <br />
        <h1
          className="home-title-lit home-hero-heading--secondary text-[clamp(1.75rem,6vw,3rem)] leading-tight text-center tracking-[0.16em]"
          style={{ fontFamily: capellaBold.style.fontFamily }}
        >
          PORTFOLIO
        </h1>


        <div className="home-hero-actions flex flex-wrap justify-center mt-8 gap-3 md:gap-5">
          <a
            href="#projects"
            className="home-hero-action text-base md:text-lg xl:text-[20px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-4 md:px-6 xl:px-8 rounded tracking-[0.12em] xl:tracking-[4px]"
            style={{ fontFamily: YapariTrial.style.fontFamily }}
          >
            MY DESIGN
          </a>

          <a
            href="#about"
            className="home-hero-action text-base md:text-lg xl:text-[20px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-4 md:px-6 xl:px-8 rounded tracking-[0.12em] xl:tracking-[4px]"
            style={{ fontFamily: YapariTrial.style.fontFamily }}
          >
            ABOUT ME
          </a>
        </div>
      </div>
    </div>
  );
}

export default Home;
