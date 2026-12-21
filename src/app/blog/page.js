import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageTop, Band, Closer } from '@/components/Parts';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const trail = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(trail));
  return (
    <>
      <JsonLd data={data} />
      <PageTop
        trail={trail}
        h1="IPTV tips from BunnyStream TV: data, VPNs and provider checks"
        lead="These IPTV tips answer three questions our support team gets again and again: how much data a stream uses, whether a VPN is worth having, and how to test an IPTV provider before paying. Each article has a table you can use with your own setup."
      />
      <Band>
        <h2>Three IPTV tips, each with a table or a test</h2>
        <div className="bz-journal">
          {posts.map((p) => (
            <Link key={p.slug} className="bz-jrow" href={`/blog/${p.slug}/`}>
              <strong>{p.h1}</strong>
              <span>{p.teaser}</span>
              <span className="bz-meta"><span>By the Support team</span><span>Published {fmtDate(p.published)}</span><span>Updated {fmtDate(p.updated)}</span></span>
            </Link>
          ))}
        </div>
      </Band>
      <Closer
        title="A question the IPTV tips do not answer?"
        text="Ask on WhatsApp, or read the [setup guides](/setup/) for your device if you want more IPTV tips for one TV."
        waText="Hello BunnyStream TV, I have a question: "
        waLabel="Ask the support team"
        href="/setup/"
        hrefLabel="browse the device guides"
      />
    </>
  );
}
