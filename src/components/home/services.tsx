import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { homeServices } from "@/data/home";
import { additionalServices, services } from "@/data/studio";

export function Services() {
  return (
    <section id="services" className="home-services shell" aria-labelledby="services-title">
      <div className="home-services-intro">
        <p className="home-label">{homeServices.disclosure}</p>
        <h2 id="services-title">{homeServices.title}</h2>
        <p>{homeServices.introduction}</p>
      </div>
      <div>
        <ul className="home-service-list">
          {services.map((service) => (
            <li key={service.number}>
              <Link href="/services/">
                <span>{service.title}</span>
                <span>{service.detail}</span>
                <Arrow diagonal />
              </Link>
            </li>
          ))}
        </ul>
        <p className="home-service-types">{additionalServices.join(" · ")}</p>
      </div>
    </section>
  );
}
