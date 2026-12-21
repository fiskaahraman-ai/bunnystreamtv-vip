import PlanCards from '@/components/PlanCards';
import JsonLd from '@/components/JsonLd';
import { PageTop, Band, BandHead, Closer } from '@/components/Parts';
import { DataTable } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const trail = [{ label: 'Home', href: '/' }, { label: 'Prices', href: '/pricing/' }];

const monthly = [
  ['3 months', '$11.67', '$21.00', '$35.00'],
  ['6 months', '$8.17', '$14.70', '$24.50'],
  ['12 months', '$5.75', '$10.35', '$17.25'],
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }),
    breadcrumb(trail),
    service(),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageTop
        trail={trail}
        h1="IPTV prices: 3, 6 and 12 month plans from $35"
        lead="All three lengths share one line-up: 40,000+ live channels and 200,000+ movies and series, in 4K when the channel provides it. These IPTV prices change only with the length and the number of screens. The cheapest month is $5.75 (12 months, one screen). Prices are in US dollars."
      />
      <Band>
        <BandHead title="Pick the screens, then the length" intro="Use the switch to change the screen count and the cards recalculate. For two screens we double the one-screen price and take 10% off; for three screens we triple it." />
        <PlanCards id="prices" />
      </Band>
      <Band tone="alt" read>
        <h2>IPTV prices per month on every plan</h2>
        <p>The same prices as a monthly figure, so plan lengths and screen counts can be compared without a calculator.</p>
        <DataTable caption="Cost per month in US dollars" head={['Plan', '1 screen', '2 screens', '3 screens']} rows={monthly} />
        <h2>Check these before you order</h2>
        <ul className="bz-list">
          <li>{rich('Test first: [try IPTV before paying](/free-trial/) with a trial login on WhatsApp, which shows the line-up on your own TV.')}</li>
          <li>{rich('Count screens that play together, not TVs you own. The [table of compatible IPTV devices](/devices/) shows what each device needs.')}</li>
          <li>{rich('See what you get: [every IPTV plan feature](/features/) and the [channel groups](/channels/).')}</li>
          <li>{rich('Compare sellers with the [seven-point provider test](/blog/how-to-choose-an-iptv-provider/).')}</li>
        </ul>
        <h2>Refunds</h2>
        <p>{rich('If a fault stays unresolved after you pay these IPTV prices, the 5-day refund applies; this is how you claim it: the [refund policy](/refund-policy/) lists what we need from you, and the [fault table](/support/) shows when it applies. Selling to your own clients? See the [reseller credit packs](/reseller/), or return to [BunnyStream TV](/).')}</p>
      </Band>
      <Closer
        title="Questions about the IPTV prices?"
        text="Press Order on a plan and WhatsApp opens with your choice already written. Support replies at any hour."
        waText="Hello BunnyStream TV, I have a question before I order: "
        waLabel="Ask a question first"
        href="/free-trial/"
        hrefLabel="try it first"
      />
    </>
  );
}
