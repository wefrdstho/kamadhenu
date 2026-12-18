import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { homeBooking, homeStudio } from "@/data/home";
import { booking } from "@/data/studio";

export function AboutEnquiry() {
  return (
    <>
      <section id="about" className="home-studio shell" aria-labelledby="about-title">
        <p className="home-label">{homeStudio.disclosure}</p>
        <div>
          <h2 id="about-title">{homeStudio.title}</h2>
          <p>{homeStudio.introduction}</p>
          <Link className="text-link" href="/about/">Meet the Studio<Arrow diagonal /></Link>
        </div>
      </section>
      <section id="enquire" className="home-enquiry" aria-labelledby="enquiry-title">
        <div className="shell">
          <h2 id="enquiry-title">{homeBooking.title}</h2>
          <div>
            <p>{homeBooking.introduction}</p>
            <Link className="home-booking" href={booking.href}>{booking.label}<Arrow diagonal /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
