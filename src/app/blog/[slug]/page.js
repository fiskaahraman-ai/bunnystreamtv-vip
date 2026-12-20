import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import Crumbs from '@/components/Crumbs';
import { Band, Closer, ReadBar } from '@/components/Parts';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const trail = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.crumb, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, title: p.title, description: p.description }),
    breadcrumb(trail),
    blogPosting(p, path),
  );
  return (
    <>
      <ReadBar />
      <JsonLd data={data} />
      <div className="bz-pagetop">
        <div className="bz-wrap bz-read">
          <Crumbs trail={trail} />
          <h1>{p.h1}</h1>
          <p className="bz-lead">{rich(p.lead)}</p>
          <p className="bz-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time dateTime={p.published}>{fmtDate(p.published)}</time></span>
            <span>Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Band read>
        <Blocks blocks={p.blocks} />
      </Band>
      <Closer
        title="Run it on your own screen"
        text="Ask for a free trial on WhatsApp and try the checks from this article on your own TV."
        waText="Hello BunnyStream TV, I would like a free trial. My device is: "
        waLabel="Ask for a free trial"
        href="/blog/"
        hrefLabel="more IPTV tips"
      />
    </>
  );
}
