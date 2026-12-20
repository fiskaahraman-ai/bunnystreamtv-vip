import Link from '@/components/Link';
import Wordmark from './Wordmark';
import { nav } from '@/config/site';

export default function Colophon() {
  return (
    <footer className="bz-foot">
      <div className="bz-wrap">
        <div className="bz-foot-head">
          <Link href="/" className="bz-home" aria-label="BunnyStream TV home"><Wordmark /></Link>
          <p>IPTV for the USA, Canada and Europe: 3, 6 and 12 month plans for one to three screens, answered on WhatsApp at any hour.</p>
        </div>
        <nav className="bz-foot-links" aria-label="Site">
          {[...nav.main, ...nav.more].map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav className="bz-foot-links bz-foot-links--quiet" aria-label="Policies">
          <span>Policies</span>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <p className="bz-foot-base">&copy; {new Date().getFullYear()} BunnyStream TV. All rights reserved.</p>
      </div>
    </footer>
  );
}
