import { PageIntro } from "@/components/ui/page-intro";
import { FilmPresentation } from "@/components/films/film-presentation";
import { films } from "@/data/films";
import { pageMetadata } from "@/lib/metadata";
import "../internal.css";

export const metadata = pageMetadata("Cinematic films", "A clearly labelled cinematic treatment and stock poster. No authorized studio video has been supplied for this demo.", "/films/");

export default function FilmsPage() {
  return (
    <main id="main-content" className="inner-page internal-page films-page shell">
      <PageIntro title="Cinematic films" description="A look at the mood, light and detail that can shape a film." />
      {films.map((film, index) => <FilmPresentation key={film.id} film={film} eager={index === 0} />)}
    </main>
  );
}
