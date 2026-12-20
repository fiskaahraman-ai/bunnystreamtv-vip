import Link from '@/components/Link';
import PlanCards from '@/components/PlanCards';
import JsonLd from '@/components/JsonLd';
import { Band, BandHead, Closer } from '@/components/Parts';
import { Accordion, DataTable, StepList, Tiles } from '@/components/Blocks';
import { IcChat } from '@/components/Icons';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'What does BunnyStream TV cost per month?', a: 'Prices start at $35 for 3 months (one screen). Six months cost $49 and twelve months $69, which is $5.75 per month, the lowest rate we offer. [Every price and screen count](/pricing/) sits on one page.' },
  { q: 'Can I try it before I pay?', a: 'Yes: write to us on WhatsApp with your device and country, and a trial login comes back. The [free trial page](/free-trial/) lists the seven checks worth running.' },
  { q: 'Is it BunnyStream TV or BunnyStream IPTV?', a: 'We write BunnyStream TV. People also type BunnyStream IPTV, BunnyStream or Bunny Stream TV, and all of them reach this site.' },
  { q: 'How many screens can play at once?', a: 'The plan you buy fixes it at one, two or three. What counts is how many screens play in the same moment; a tablet with the app installed but switched off does not count.' },
  { q: 'What if the stream stops working?', a: 'Start with the [symptom table](/support/), then write to support on WhatsApp; someone answers at any hour. Faults that stay unresolved fall under the 5-day refund window.' },
];

const provider = [
  ['Price per month', 'From $5.75, written next to every plan', '[IPTV prices](/pricing/)'],
  ['A trial before you pay', 'Free trial on request, with a test list', '[IPTV free trial](/free-trial/)'],
  ['Refund terms in plain words', '5 days for unresolved technical faults', '[Refund policy](/refund-policy/)'],
  ['Which devices work', 'A table of ten device types and their logins', '[Compatible devices](/devices/)'],
  ['What is in the line-up', 'Six channel groups and 200,000+ on-demand titles', '[Channel list](/channels/)'],
  ['Who answers when it breaks', 'A support team on WhatsApp, 24/7', '[Troubleshooting](/support/)'],
];

const steps = [
  { title: 'Pick a plan', body: 'Decide on a length (3, 6 or 12 months) and a screen count, then message your order to us on WhatsApp.' },
  { title: 'Get your login', body: 'Your login arrives as the type your device uses: Xtream Codes details (server, username, password), an M3U link, or the portal address a MAG box needs.' },
  { title: 'Install a player', body: 'Open the [setup guide for your device](/setup/) and follow its menu names.' },
  { title: 'Test and watch', body: 'Channels load first, then on-demand titles, then the guide. Start with the group you watch most.' },
];

export default function Home() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description }),
    service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="bz-hero">
        <div className="bz-wrap">
          <h1>Watch 40,000+ live channels with BunnyStream TV, the <em>IPTV provider</em> for 4K</h1>
          <p className="bz-hero-lead">
            BunnyStream TV is an IPTV provider with one price list and a 5-day refund if a technical fault cannot be fixed: 40,000+ live channels, 200,000+ films and series, 4K where the source offers it, for homes in the USA, Canada and Europe. Plans start at $35 for 3 months. To see how the line-up is organised, read the <Link href="/channels/">IPTV channel list</Link> first.
          </p>
          <div className="bz-row">
            <Link className="bz-btn" href="/pricing/">See the price list</Link>
            <a className="bz-btn bz-btn--line" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer"><IcChat width={20} height={20} /> Ask a question first</a>
          </div>
          <ul className="bz-facts">
            <li>Up to 4K</li>
            <li>1, 2 or 3 screens</li>
            <li>24/7 WhatsApp support</li>
          </ul>
        </div>
      </section>

      <Band tone="alt">
        <BandHead title="The full price list: 3, 6 or 12 months" intro="Here is the full price list. There is no other one. Channels, on-demand titles and tools are identical across plans; only the length and the screen count differ." />
        <PlanCards id="home-prices" />
        <p className="bz-foot-note">{rich('If a fault stays unresolved, the 5-day refund applies; the [fault table](/support/) shows exactly when. [The features page](/features/) lists everything else a plan holds.')}</p>
      </Band>

      <Band>
        <ul className="bz-numbers" aria-label="BunnyStream TV in numbers">
          <li><b>40,000+</b><span>live channels in six groups</span></li>
          <li><b>200,000+</b><span>movies and series on demand</span></li>
          <li><b>99.9%</b><span>server uptime</span></li>
          <li><b>$5.75</b><span>lowest price per month</span></li>
        </ul>
      </Band>

      <Band tone="alt">
        <BandHead title="What an IPTV provider should show you before you pay" intro="Six things you can check in a few minutes, and exactly where we show each one." />
        <DataTable caption="What to check, what BunnyStream TV shows, and where" head={['Check', 'What we show', 'Where to read it']} rows={provider} />
        <p>{rich('Comparing several sellers? The article on [how to choose an IPTV provider](/blog/how-to-choose-an-iptv-provider/) turns this table into a seven-point test you can run in any trial.')}</p>
      </Band>

      <Band>
        <BandHead title="Six channel groups, 40,000+ channels" intro="The groups below are how the list is organised in your player. The channels page explains each one without naming channels, because the line-up changes." />
        <Tiles
          cols={3}
          items={[
            { icon: 'sport', title: 'Sports', body: 'Live matches and sports news, built to hold a stream for a full game.' },
            { icon: 'movie', title: 'Movies', body: 'Channels that play films all day, next to an on-demand library.' },
            { icon: 'series', title: 'Series', body: 'Episodes in a row on live channels and on a series shelf.' },
            { icon: 'kids', title: 'Kids', body: 'Every children\'s channel sits together, which makes a parental choice quick.' },
            { icon: 'news', title: 'News', body: 'Local, national and world news in several languages.' },
            { icon: 'world', title: 'International', body: 'Many languages and regions in one group, for a household that switches between them.' },
          ]}
        />
        <p className="bz-foot-note">{rich('Open the [full channel list guide](/channels/) for how to find a channel quickly, or the [feature table](/features/) for the tools around it.')}</p>
      </Band>

      <Band tone="alt">
        <BandHead title="From order to first channel: exactly what happens" intro="Four steps, about a quarter of an hour per TV, most of it typing the login." />
        <StepList items={steps} />
        <p className="bz-foot-note">{rich('Check that [your device is supported](/devices/) first, or [ask for a free trial](wa:trial) to see the list on your own screen.')}</p>
      </Band>

      <Band>
        <div className="bz-two">
          <div>
            <h2>Common questions</h2>
            <Accordion items={faq} />
            <p className="bz-foot-note">{rich('Every answer is in the [IPTV questions and answers](/faq/) page.')}</p>
          </div>
          <div>
            <h2>Three articles from the support team</h2>
            <div className="bz-journal">
              {posts.map((p) => (
                <Link key={p.slug} className="bz-jrow" href={`/blog/${p.slug}/`}>
                  <strong>{p.crumb}</strong>
                  <span>{p.teaser}</span>
                </Link>
              ))}
            </div>
            <p className="bz-foot-note">{rich('More in the [IPTV tips blog](/blog/).')}</p>
          </div>
        </div>
      </Band>

      <Closer
        title="Try the line-up on your own screen"
        text="Ask for a free trial on WhatsApp. Or read [who runs BunnyStream TV](/about/), how [reseller credits](/reseller/) work, or what to do [when a stream stops](/support/)."
        waText={wa.trial}
        waLabel="Request a free trial"
      />
    </>
  );
}
