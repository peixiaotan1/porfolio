import Image from "next/image";

export default function TravelAlbum({ title, year, entries }) {
  const mediaLabel = entries.some((entry) => entry.video) ? "Photos and videos" : "Photos";

  return (
    <main className="page travel-album">
      <p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation preserves the fragment on repeat visits. */}
        <a href="/#others">Back to Others</a>
      </p>
      <h1>{title}</h1>
      <p>{mediaLabel} from <time dateTime={year}>{year}</time></p>
      <hr />
      <div className="travel-gallery">
        {entries.map(({ image, video, alt, caption }, index) => (
          <figure key={video?.src ?? image.src}>
            {video ? (
              <video
                aria-label={caption}
                controls
                playsInline
                preload="none"
                poster={video.poster}
                width={video.width}
                height={video.height}
              >
                <source src={video.src} type="video/mp4" />
                <a href={video.src}>Open video</a>
              </video>
            ) : (
              <a href={image.src}>
                <Image
                  src={image}
                  alt={alt}
                  preload={index === 0}
                  sizes={index === 0
                    ? "(max-width: 608px) calc(100vw - 46px), 562px"
                    : "(max-width: 448px) calc(100vw - 46px), 402px"}
                />
              </a>
            )}
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
