import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand";
import { booking, navigation, studio } from "@/data/studio";
import { Arrow } from "@/components/ui/arrow";

export function Footer() {
  return (
    <footer className="site-footer shell">
      <Link className="footer-brand" href="/">
        <BrandLockup footer />
      </Link>
      <p>A considered space for stories worth keeping.</p>
      <nav className="footer-nav" aria-label="Footer navigation">
        {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        <Link href={booking.href}>{booking.label}</Link>
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {studio.fullName} · Website demo</span>
        <a href="#asset-note">Demo asset information <Arrow diagonal /></a>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
