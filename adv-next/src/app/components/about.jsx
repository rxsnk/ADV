"use client";

import React from "react";
import "./about.css";
import localFont from "next/font/local";
import BlenderIcon from "./BlenderIcon";
import CanvaIcon from "./CanvaIcon";

const YapariTrial = localFont({
  src: "../fonts/YapariTrial-Regular.ttf",
});

const GlacialIndefference = localFont({
  src: "../fonts/GlacialIndifference-Bold.otf",
});

const GlacialRegular = localFont({
  src: "../fonts/GlacialIndifference-Regular.otf",
});

function About() {
  return (
    <div id="about" className="about scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-5 py-12 md:py-16 mb-24 md:mb-60">
        <div className="flex-1 space-y-8 md:space-y-10 text-left ml-0 md:ml-15">
          <div className="her scroll-reveal">
            <p
              className="text-[clamp(2.75rem,6vw,5.625rem)] xl:text-[90px]"
              style={{ fontFamily: YapariTrial.style.fontFamily }}
            >
              WHO IS SHE?
            </p>
            <p
              className="text-[clamp(1.125rem,3vw,2.375rem)]"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              An aspiring graphic designer with at least one year experience on
              the field.
            </p>
          </div>

          <div className="history scroll-reveal">
            <h1
              className="text-[clamp(2.25rem,5vw,4.0625rem)] xl:text-[65px]"
              style={{ fontFamily: YapariTrial.style.fontFamily }}
            >
              From Paper to Pixel
            </h1>
            <p
              className="text-[clamp(1rem,2.75vw,2.1875rem)]"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              I started out with working with paper, paint, and ink before
              bringing my creativity into a digital space. Years of traditional
              drawing taught me how to see balance, color harmony, and
              typographic detail long before opening design software. Today, I
              apply those fundamentals to graphic design—turning rough
              sketchbook concepts into clean brand visuals, custom lettering,
              and cohesive digital layouts.
            </p>
          </div>
        </div>

        <div className="mr-0 xl:mr-70 text-[200px] flex items-center justify-center md:justify-end">
          <h2
            aria-label="GRAPHX"
            className="about-graphx"
            style={{ fontFamily: YapariTrial.style.fontFamily }}
          >
            <span aria-hidden="true">
              GR
              <br />
              AP
              <br />
              HX
            </span>
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="scroll-reveal ml-5 md:ml-20 mb-15">
          <p
            className="text-[clamp(2.75rem,8vw,6.25rem)] leading-tight"
            style={{ fontFamily: YapariTrial.style.fontFamily }}
          >
            Expertise &amp; <br /> Exploration
          </p>
        </div>

        <div className="scroll-reveal about-offset-medium mb-15">
          <h1
            className="text-[clamp(2rem,4vw,3.125rem)]"
            style={{ fontFamily: GlacialIndefference.style.fontFamily }}
          >
            Experiences
          </h1>
          <p
            className="max-w-full text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 hover:bg-purple-900 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200 mb-3"
            style={{ fontFamily: GlacialRegular.style.fontFamily }}
          >
            ITS Creatives Committee 2025 - Present
          </p>
          <p
            className="max-w-full text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 hover:bg-purple-900 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
            style={{ fontFamily: GlacialRegular.style.fontFamily }}
          >
            IT Olympiad (infographics) - October 2026
          </p>
        </div>

        <div className="scroll-reveal relative z-10 mb-15 about-offset-large">
          <h1
            className="text-[clamp(2rem,4vw,3.125rem)]"
            style={{ fontFamily: GlacialIndefference.style.fontFamily }}
          >
            Skills
          </h1>
          <div className="flex flex-wrap gap-3">
            <p
              className="text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 hover:bg-purple-900 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
            style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              Typography
            </p>
            <p
              className="text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 hover:bg-purple-900 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
            style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              Brand Identity
            </p>
          </div>
        </div>

        <div className="scroll-reveal about-offset-medium mb-15">
          <h1
            className="text-[clamp(2rem,4vw,3.125rem)]"
            style={{ fontFamily: GlacialIndefference.style.fontFamily }}
          >
            Software used
          </h1>
          <div className="flex flex-wrap gap-5">
            <p
              className="hover:bg-purple-900 text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              canva
            </p>
            <p
              className="hover:bg-purple-900 text-[clamp(0.9rem,1.8vw,1.5625rem)] xl:text-[25px] inline-block px-4 py-2 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              blender
            </p>
          </div>
        </div>

        <div className="scroll-reveal mb-15 about-offset-large">
          <h1
            className="text-[clamp(2rem,4vw,3.125rem)]"
            style={{ fontFamily: GlacialIndefference.style.fontFamily }}
          >
            Currently exploring
          </h1>
          <div className="flex flex-wrap gap-5">
            <p
              className="hover:bg-purple-900 text-[clamp(0.9rem,1.8vw,1.25rem)] inline-block px-4 py-2 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              blender
            </p>
            <p
              className="hover:bg-purple-900 text-[clamp(0.9rem,1.8vw,1.25rem)] inline-block px-4 py-2 rounded-full border border-purple-400/40 bg-white/5 backdrop-blur-md uppercase tracking-widest text-purple-200"
              style={{ fontFamily: GlacialRegular.style.fontFamily }}
            >
              logo animation
            </p>
          </div>
        </div>
        <div className="mt-8 flex justify-center xl:absolute xl:right-8 xl:top-40 xl:mt-0 xl:w-[min(42vw,36rem)]">
          <BlenderIcon />
        </div>
        <div className="mt-8 flex justify-center xl:absolute xl:left-[min(26rem,30vw)] xl:top-[40rem] xl:mt-0 xl:w-[min(30vw,24rem)]">
          <CanvaIcon />
        </div>
      </div>
    </div>
  );
}

export default About;