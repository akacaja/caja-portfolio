"use client";

import { useEffect, useRef } from "react";

/* Imagem da thumb de um case. Se houver thumb em vídeo, toca em loop, sem som,
   com a imagem como pôster enquanto carrega.

   O autoplay sozinho não basta: o navegador às vezes não inicia ou pausa vídeos
   que saem da tela (a roda de projetos gira os cards) e não retoma. Então a
   própria thumb dá play quando aparece e pausa quando sai. */
export function ThumbMedia({
  src,
  video,
  draggable,
}: {
  src: string;
  video?: { mp4: string; webm?: string } | null;
  draggable?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // exigido pelo navegador para tocar sozinho
    let visible = false;
    const play = () => {
      if (visible && v.paused) v.play().catch(() => {});
    };
    const obs = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) play();
        else if (!v.paused) v.pause();
      },
      { threshold: 0.01 },
    );
    obs.observe(v);
    // ainda visível e pausado por outro motivo (ex.: o card mudou de lugar): retoma
    const onPause = () => requestAnimationFrame(play);
    v.addEventListener("pause", onPause);
    v.addEventListener("canplay", play);
    return () => {
      obs.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("canplay", play);
    };
  }, []);

  if (video) {
    return (
      <video ref={ref} poster={src} autoPlay loop muted playsInline preload="metadata" aria-hidden draggable={draggable}>
        {video.webm && <source src={video.webm} type="video/webm" />}
        <source src={video.mp4} type="video/mp4" />
      </video>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" draggable={draggable} />;
}
