import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { hero, heroMedia } from "@/data/home";
import { booking } from "@/data/studio";

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <figure className="hero-visual">
        <link rel="preload" as="image" href={heroMedia.src} imageSrcSet={heroMedia.sources}
          imageSizes={heroMedia.sizes} fetchPriority="high" />
        <picture>
          <source srcSet={heroMedia.sources} sizes={heroMedia.sizes} type="image/webp" />
          <Image src={heroMedia.src} alt={hero.alt} fill loading="eager" fetchPriority="high" sizes={heroMedia.sizes} />
        </picture>
        <figcaption>{hero.caption}</figcaption>
      </figure>
      <div className="home-hero-copy shell">
        <div>
          <h1 id="hero-title">{hero.title}<br /><em>{hero.closing}</em></h1>
          <p>{hero.introduction}</p>
          <div className="home-actions">
            <Link className="home-booking" href={booking.href}>{booking.label}<Arrow diagonal /></Link>
            <Link className="text-link" href="/portfolio/">Explore Our Work<Arrow diagonal /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
