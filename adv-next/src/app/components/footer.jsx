function Footer() {
  const linkClass =
    "w-fit text-sm text-zinc-400 transition-colors hover:text-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c2f23a]";

  return (
    <footer className="scroll-reveal mt-24 border-t border-white/10 bg-black/40 px-6 py-12 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
        <div>
          <a
            href="#home"
            className="inline-block text-4xl tracking-wide text-white transition-colors hover:text-violet-500"
          >
            GRAPHX
          </a>
          <p className="mt-1 text-xs tracking-[0.3em] text-zinc-400">DESIGN</p>
          <p className="mt-6 max-w-xs text-sm leading-6 text-zinc-400">
            Graphic design portfolio by Rexxa.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Explore
          </h2>
          <ul className="flex flex-col gap-3">
            <li><a className={linkClass} href="#home">Home</a></li>
            <li><a className={linkClass} href="#about">About</a></li>
            <li><a className={linkClass} href="#projects">Projects</a></li>
            <li><a className={linkClass} href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Featured work
          </h2>
          <ul className="flex flex-col gap-3">
            <li><a className={linkClass} href="#poster-design-heading">Poster design</a></li>
            <li><a className={linkClass} href="#logo-animation-heading">Logo animation</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Connect
          </h2>
          <ul className="flex flex-col gap-3">
            <li>
              <a className={linkClass} href="mailto:rexxa.ai07@gmail.com">
                rexxa.ai07@gmail.com
              </a>
            </li>
            <li>
              <a
                className={linkClass}
                href="https://www.instagram.com/rxsnk_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className={linkClass}
                href="https://t.me/rexxa"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-5 text-xs text-zinc-500">
        © Rexxa. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
