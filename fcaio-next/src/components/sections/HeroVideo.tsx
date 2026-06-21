"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Vídeo de fundo do hero.
 * - preload="metadata" + poster: evita baixar o mp4 inteiro no load (LCP).
 * - prefers-reduced-motion: troca o vídeo autoplay por uma imagem estática.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="hero-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          width={1280}
          height={720}
        />
      </div>
    );
  }

  return (
    <div className="hero-video" aria-hidden="true">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-poster.jpg"
      >
        <source src="/video1.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
