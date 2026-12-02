"use client";

import Image from "next/image";
import { useContext, useEffect, useRef } from "react";
import { HeroLoadingContext, type HeroLoadStatus } from "./hero-loading";

export function HeroOrbit({ className }: { className: string }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const setLoadStatus = useContext(HeroLoadingContext);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;
    let active = true;

    const reportLoad = async () => {
      const source = image.currentSrc;
      let status: HeroLoadStatus = "ready";
      try {
        await image.decode();
      } catch {
        status = "error";
      }
      if (active && image.complete && image.currentSrc === source) setLoadStatus(status);
    };

    image.addEventListener("load", reportLoad);
    image.addEventListener("error", reportLoad);
    if (image.complete) void reportLoad();

    return () => {
      active = false;
      image.removeEventListener("load", reportLoad);
      image.removeEventListener("error", reportLoad);
    };
  }, [setLoadStatus]);

  return (
    <picture className={className}>
      <source
        media="(prefers-reduced-motion: no-preference)"
        srcSet="/media/poppy-v2-orbit.webp"
        type="image/webp"
      />
      <Image
        ref={imageRef}
        src="/media/poppy-v2-orbit-poster.webp"
        alt="Poppy V2 with its face display, extended telescoping body, and gripper arm."
        fill
        loading="eager"
        unoptimized
      />
    </picture>
  );
}
