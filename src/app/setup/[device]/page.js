import { notFound } from 'next/navigation';
import { PageTop, Band, Closer, ReadBar } from '@/components/Parts';
import { StepList, DataTable } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-${g.key}` }));

const keyOf = (device) => device.replace(/^iptv-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/setup/iptv-${g.key}/`, ...guideMeta[g.key] });
}

const dateLabel = new Date(site.updated + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/setup/iptv-${g.key}/`;
  const trail = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, ...guideMeta[g.key] }),
    breadcrumb(trail),
    howTo({ name: g.h1, description: plain(g.lead), steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })) }),
  );
  return (
    <>
      <ReadBar />
      <JsonLd data={data} />
      <PageTop trail={trail} h1={g.h1} lead={g.lead} updated={{ iso: site.updated, label: dateLabel }} />
      <Band read>
        <h2>What you need before you start</h2>
        <ul className="bz-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Band>
      <Band tone="alt" read>
        <h2>{g.kwTitle}: the steps with menu names</h2>
        <StepList items={g.steps} />
      </Band>
      <Band read>
        <h2>If a step fails</h2>
        <p>Look for the step you were on; the rows below pair each symptom with the fix that clears it most often.</p>
        <DataTable head={['Step', 'What you see', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>Where to go next</h2>
        <p>{rich(g.related)}</p>
      </Band>
      <Closer
        title={`Need a hand with ${g.device}?`}
        text={`If this ${g.kwTitle} stops at a step, tell us the model and the step where you stopped. A person answers on WhatsApp whatever the hour.`}
        waText={`Hello BunnyStream TV, I need help with setup on ${g.device}. I am at step: `}
        waLabel="Get setup help"
      />
    </>
  );
}
