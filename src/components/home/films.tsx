import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { heroMedia, homeFilms } from "@/data/home";
import { films } from "@/data/films";

export function Films() {
  const film = films[0];
  if (!film) return null;

  return (
    <section id="films" className="home-films" aria-labelledby="films-title">
      <div className="film-frame">
        <picture className="home-film-image">
          {film.poster.src === heroMedia.src && (
            <source media="(max-width: 900px)" type="image/webp" srcSet={heroMedia.sources} sizes={heroMedia.sizes} />
          )}
          <Image src={film.poster.src} alt={film.poster.alt} width={1800} height={1200} />
        </picture>
        <div className="home-film-copy">
          <p className="home-label">Cinematic films</p>
          <h2 id="films-title">{film.title}</h2>
          <p>{homeFilms.introduction}</p>
          <Link className="text-link film-status" href="/films/">Explore Films<Arrow diagonal /></Link>
          <p className="film-caption">{homeFilms.caption}</p>
        </div>
      </div>
    </section>
  );
}
