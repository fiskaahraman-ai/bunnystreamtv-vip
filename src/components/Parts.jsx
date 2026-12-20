import Link from '@/components/Link';
import Crumbs from './Crumbs';
import { IcChat, IcGo } from './Icons';
import { waLink } from '@/config/site';
import { rich } from '@/lib/rich';

// Top of every inner page: breadcrumbs, one H1, a lead, optional date line.
export function PageTop({ trail, h1, lead, updated }) {
  return (
    <div className="bz-pagetop">
      <div className="bz-wrap bz-read">
        <Crumbs trail={trail} />
        <h1>{h1}</h1>
        {lead && <p className="bz-lead">{rich(lead)}</p>}
        {updated && <p className="bz-dateline">Updated <time dateTime={updated.iso}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Band({ tone = 'base', read = false, children, id }) {
  return (
    <section id={id} className={`bz-band bz-band--${tone}`}>
      <div className={`bz-wrap${read ? ' bz-read bz-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function BandHead({ title, intro, center = false }) {
  return (
    <div className={`bz-bandhead${center ? ' is-center' : ''}`}>
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing block: one heading, one line, a WhatsApp button and an optional page link.
export function Closer({ title, text, waText, waLabel = 'Ask on WhatsApp', href, hrefLabel }) {
  return (
    <section className="bz-band bz-closer">
      <div className="bz-wrap bz-closer-box">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="bz-closer-acts">
          <a className="bz-btn bz-btn--chat" href={waLink(waText)} target="_blank" rel="noopener noreferrer"><IcChat width={20} height={20} /> {waLabel}</a>
          {href && <Link className="bz-btn bz-btn--line" href={href}>{hrefLabel} <IcGo width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Reading progress bar driven by CSS scroll-driven animation (progressive enhancement; hidden without support).
export function ReadBar() {
  return <div className="bz-readbar" aria-hidden="true" />;
}
