import Link from '@/components/Link';

export const metadata = { title: 'Page not found | BunnyStream TV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="bz-band bz-band--base">
      <div className="bz-wrap bz-read">
        <h1>This address leads nowhere</h1>
        <p className="bz-lead">The link may be old or mistyped. Start from one of these pages instead.</p>
        <p className="bz-row"><Link className="bz-btn" href="/">Go to the home page</Link><Link className="bz-btn bz-btn--line" href="/pricing/">See the prices</Link></p>
      </div>
    </section>
  );
}
