"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Typed from "typed.js";
import logo from "../app/images/Logo2.webp";
import { site } from "../data/site";

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) {
      return undefined;
    }

    const typedInstance = new Typed(typedRef.current, {
      strings: [site.typedIntro],
      typeSpeed: 25,
      backSpeed: 30,
      loop: false,
    });

    return () => typedInstance.destroy();
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">{site.brand}</p>
        <h1 id="hero-title">{site.name}</h1>
        <p className="hero__tagline">{site.tagline}</p>
        <p className="hero__typed" aria-live="polite">
          <span ref={typedRef} />
        </p>
        <div className="hero__actions">
          <Link href="/#ai" className="btn btn--primary">
            Building with AI
          </Link>
          <Link href="/projects" className="btn btn--ghost">
            View projects
          </Link>
          <Link href="/contact" className="btn btn--ghost">
            Contact
          </Link>
          <a
            href={site.github}
            className="btn btn--ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="hero__mark">
        <Image
          src={logo}
          alt="AreSayYoo logo"
          className="hero__logo"
          priority
        />
      </div>
    </section>
  );
}
