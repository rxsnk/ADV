"use client";

import React from "react";
import Image from "next/image";
import localFont from 'next/font/local';

const capellaBold = localFont({
  src: '../fonts/capellabold.ttf',

});

const YapariTrial = localFont({
  src: '../fonts/YapariTrial-Regular.ttf',

});

const GlacialIndefference = localFont({
  src: '../fonts/GlacialIndifference-Bold.otf',

});

const GlacialRegular = localFont({
  src: '../fonts/GlacialIndifference-Regular.otf',
});

function Contact() {
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name");
        const email = formData.get("email");
        const message = formData.get("message");
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );

        window.location.href = `mailto:rexxa.ai07@gmail.com?subject=${subject}&body=${body}`;
    }

    return (

        <div id="contact" className="mt-24 md:mt-40 xl:mt-95 scroll-mt-24 px-5 xl:px-0">

        
           
            <p className="text-[clamp(2.5rem,7.8vw,6.25rem)] xl:text-[100px] text-left ml-0 md:ml-8 xl:ml-50 leading-[0.85] scroll-reveal" style={{ fontFamily: GlacialIndefference.style.fontFamily }}> NEED A FRESH</p>
            <p className="text-[clamp(2.5rem,9vw,7.5rem)] xl:text-[120px] text-left ml-0 md:ml-8 xl:ml-50 text-[#7B4DFF] leading-[0.85] mt-4 scroll-reveal" style={{ fontFamily: GlacialIndefference.style.fontFamily }}> DIGITAL LOOK?</p>

            <p className="text-[clamp(1.125rem,2.7vw,2.1875rem)] xl:text-[35px] text-left ml-0 md:ml-8 xl:ml-50 leading-tight mt-5 tracking-wide scroll-reveal" style={{ fontFamily: YapariTrial.style.fontFamily }}> Drop a <span className="underline">line</span> and let&apos;s design!</p>
        

        <div className="items-right">
        <div className="mt-12 grid w-full grid-cols-1 text-center gap-8 sm:grid-cols-3 sm:gap-4 scroll-reveal xl:mt-20 xl:mb-15 xl:flex xl:flex-row xl:justify-start xl:gap-25 xl:ml-80">
            <div className="flex flex-col items-center text-center">
                <Image src="/images/instagram.png"
                alt="instagram"
                width={100}
                height={100}
                priority>
                     </Image>
                <p className="text-[25px] text-center mt-5" style={{ fontFamily: GlacialRegular.style.fontFamily }}> Instagram</p>
                <a href="https://www.instagram.com/rxsnk_/" target="_blank" rel="noopener noreferrer" className="contact-social-link text-[15px] text-center hover:underline">rxsnk</a>
            </div>

            <div className="flex flex-col items-center text-center">
                  <Image src="/images/email.png"
                alt="email"
                width={100}
                height={100}
                priority>
                     </Image>
                <p className="text-[25px] text-center mt-5" style={{ fontFamily: GlacialRegular.style.fontFamily }}> Gmail </p>
                <a href="mailto:rexxa.ai07@gmail.com" className="contact-social-link break-all text-[15px] text-center hover:underline">rexxa.ai07@gmail.com</a>
            </div>

            <div className="flex flex-col items-center text-center">
                <Image src="/images/telegram (1).png"
                alt="telegram"
                width={100}
                height={80}
                priority>
                     </Image>

                <p className="text-[25px] text-center mt-5" style={{ fontFamily: GlacialRegular.style.fontFamily }}> Telegram </p>
                <a href="https://t.me/rexxa" target="_blank" rel="noopener noreferrer" className="contact-social-link text-[15px] text-center hover:underline">rexxa</a>
            </div>
        </div>
        

        <div className="mt-10 flex w-full flex-col items-center scroll-reveal xl:-mt-135 xl:ml-120">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[42rem] rounded-3xl border border-white/10 bg-zinc-950/80 p-6 text-left shadow-2xl shadow-violet-950/30 backdrop-blur-md sm:p-8"
          >
            <div className="mb-8">
              <p className="text-2xl font-semibold text-white sm:text-3xl" style={{ fontFamily: GlacialRegular.style.fontFamily }}>
                Send a message
              </p>
              <p className="mt-2 text-sm text-zinc-400 sm:text-base">
                Tell me a little about what you have in mind.
              </p>
            </div>

            <div className="mb-6">
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-200">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-200">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                required
              />
            </div>

            <div className="mb-7">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-200">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write a message"
                className="min-h-40 w-full resize-y rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                required
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-xl bg-violet-500 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Send message
            </button>
          </form>
        </div>

        </div>
        </div>
    );
}

export default Contact;