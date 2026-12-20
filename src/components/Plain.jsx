import { PageTop, Band, Closer } from './Parts';
import { Blocks } from './Blocks';
import JsonLd from './JsonLd';
import { meta } from '@/data/meta';
import { organization, website, webpage, breadcrumb, faqPage, graph } from '@/lib/seo';
import { plain } from '@/lib/rich';

// Renders one entry of src/data/pages.js.
export default function Plain({ page }) {
  const m = meta[page.meta];
  const faqItems = page.sections.flatMap((s) => s.blocks).filter((b) => b.t === 'faq').flatMap((b) => b.items.map((i) => ({ q: i.q, a: plain(i.a) })));
  const data = graph(
    organization(),
    website(),
    webpage({ path: m.path, title: m.title, description: m.description }),
    breadcrumb(page.crumbs),
    faqItems.length ? faqPage(faqItems) : null,
  );
  return (
    <>
      <JsonLd data={data} />
      <PageTop trail={page.crumbs} h1={page.h1} lead={page.lead} />
      {page.sections.map((s, i) => (
        <Band key={i} tone={s.alt ? 'alt' : 'base'} read={s.narrow !== false}>
          <Blocks blocks={s.blocks} />
        </Band>
      ))}
      {page.cta && <Closer {...page.cta} />}
    </>
  );
}
