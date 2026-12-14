/* Imagem da thumb de um case. Se houver thumb em vídeo, toca em loop, sem som,
   com a imagem como pôster enquanto carrega. */
export function ThumbMedia({
  src,
  video,
  draggable,
}: {
  src: string;
  video?: { mp4: string; webm?: string } | null;
  draggable?: boolean;
}) {
  if (video) {
    return (
      <video poster={src} autoPlay loop muted playsInline preload="metadata" aria-hidden draggable={draggable}>
        {video.webm && <source src={video.webm} type="video/webm" />}
        <source src={video.mp4} type="video/mp4" />
      </video>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" draggable={draggable} />;
}
