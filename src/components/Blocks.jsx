import Link from '@/components/Link';
import { rich } from '@/lib/rich';
import { IcGo, IcSport, IcMovie, IcSeries, IcKids, IcNews, IcWorld } from './Icons';

const glyph = { sport: IcSport, movie: IcMovie, series: IcSeries, kids: IcKids, news: IcNews, world: IcWorld };

export function Accordion({ items, open = false }) {
  return (
    <div className="bz-acc">
      {items.map((it) => (
        <details key={it.q} className="bz-acc-item" open={open || undefined}>
          <summary><span>{it.q}</span></summary>
          <p>{rich(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

export function StepList({ items }) {
  return (
    <ol className="bz-stepper">
      {items.map((s, i) => (
        <li key={s.title} className="bz-stepper-item">
          <span className="bz-stepper-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{rich(s.body)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DataTable({ head, rows, caption }) {
  return (
    <div className="bz-tablewrap" tabIndex={0} role="region" aria-label={caption || 'Table'}>
      <table className="bz-table">
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Tiles({ items, cols = 3 }) {
  return (
    <div className={`bz-tiles bz-tiles--${cols}`}>
      {items.map((c) => {
        const G = glyph[c.icon];
        return (
          <article key={c.title} className="bz-tile">
            {G && <span className="bz-tile-ic"><G /></span>}
            <h3>{c.title}</h3>
            <p>{rich(c.body)}</p>
            {c.href && <Link className="bz-tile-link" href={c.href}>{c.linkText} <IcGo width={16} height={16} /></Link>}
          </article>
        );
      })}
    </div>
  );
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i}>{rich(b.x)}</h2>;
      case 'h3': return <h3 key={i}>{rich(b.x)}</h3>;
      case 'p': return <p key={i}>{rich(b.x)}</p>;
      case 'ul': return <ul key={i} className="bz-list">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="bz-list bz-list--num">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ol>;
      case 'note': return <aside key={i} className="bz-note">{rich(b.x)}</aside>;
      case 'table': return <DataTable key={i} head={b.head} rows={b.rows} caption={b.caption} />;
      case 'cards': return <Tiles key={i} items={b.items} cols={b.cols} />;
      case 'steps': return <StepList key={i} items={b.items} />;
      case 'faq': return <Accordion key={i} items={b.items} open />;
      default: return null;
    }
  });
}
