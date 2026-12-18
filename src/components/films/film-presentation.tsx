import type { Film } from "@/data/films";
import { EnquiryLink } from "@/components/ui/enquiry-link";
import { EditorialImage } from "@/components/ui/editorial-image";

export function FilmPresentation({ film, eager }: { film: Film; eager: boolean }) {
  const titleId = film.id + "-title";
  return (
    <article className="film-editorial" aria-labelledby={titleId}>
      <figure>
        <div className="film-poster internal-image" data-media-status={film.status}>
          {film.status === "authorized" ? (
            <video controls playsInline preload="none" poster={film.poster.src} aria-label={film.title}>
              <source src={film.video.src} />
              <track kind="captions" src={film.video.captions} srcLang="en" label="English" default />
              Your browser cannot play this film. <a href={film.video.src}>Download the authorized video.</a>
            </video>
          ) : (
            <EditorialImage image={film.poster} eager={eager} sizes="(max-width: 740px) 100vw, 90vw" />
          )}
        </div>
        <figcaption className="media-caption">
          {film.status === "concept" && <strong>Concept only / No video</strong>}
          {film.poster.caption}
        </figcaption>
      </figure>
      <div className="film-information">
        <h2 id={titleId}>{film.title}</h2>
        <div>
          <p>{film.description}</p>
          {film.status === "authorized" && (
            <><p className="content-note">{film.video.rightsNote}</p><details><summary>Read the film transcript</summary><p>{film.video.transcript}</p></details></>
          )}
          <EnquiryLink category="cinematic">Discuss a cinematic story</EnquiryLink>
        </div>
      </div>
    </article>
  );
}
