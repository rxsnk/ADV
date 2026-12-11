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

      <div className="absolute top-[55%] right-[2%] -translate-y-1/2 z-2 max-w-480px text-white text-left">
        <h1
          className="home-title-lit text-[125px] leading-[0.5]"
          style={{ fontFamily: capellaBold.style.fontFamily }}
        >
          GRAPHX
        </h1>
        <br />
        <h1
          className="home-title-lit text-[60px] leading-[0.1] text-center tracking-[10px]"
          style={{ fontFamily: capellaBold.style.fontFamily }}
        >
          PORTFOLIO
        </h1>


        <div className="flex justify-center mt-12 gap-15">
          <a
            href="#projects"
            className="text-[20px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-8 rounded tracking-[4px]"
            style={{ fontFamily: YapariTrial.style.fontFamily }}
          >
            MY DESIGN
          </a>

          <a
            href="#about"
            className="text-[20px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-8 rounded ml-20 tracking-[4px]"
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
