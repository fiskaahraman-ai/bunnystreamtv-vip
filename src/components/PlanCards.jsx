'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IcTick } from './Icons';

// Switching screens re-keys the cards inside <ViewTransition>: a cross-fade where supported, a plain swap elsewhere.
const Fade = ViewTransition || Fragment;
const quarter = (n) => activePlans.find((p) => p.months === 3).prices[n];

export default function PlanCards({ id = 'plans' }) {
  const [screens, setScreens] = useState(1);
  const pick = (n) => startTransition(() => setScreens(n));

  return (
    <div className="bz-plans">
      <div className="bz-pick">
        <p id={`${id}-l`}>How many screens play at once</p>
        <div className="bz-pick-set" role="radiogroup" aria-labelledby={`${id}-l`}>
          {screenOptions.map((n) => (
            <button key={n} type="button" role="radio" aria-checked={screens === n} className={`bz-pick-opt${screens === n ? ' is-set' : ''}`} onClick={() => pick(n)}>
              {n} {n === 1 ? 'screen' : 'screens'}
            </button>
          ))}
        </div>
      </div>
      <Fade key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="bz-plan-row">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = quarter(screens) * (p.months / 3);
            const save = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const twoOff = screens === 2 ? p.prices[1] * 2 - price : 0;
            const msg = `Hello BunnyStream TV, I would like the ${p.months}-month plan for ${screens} ${screens === 1 ? 'screen' : 'screens'} at ${fmt(price)}.`;
            return (
              <article key={p.id} className={`bz-plan${p.recommended ? ' is-star' : ''}`}>
                <header>
                  <h3>{p.months} months</h3>
                  {p.recommended && <span className="bz-tag">Best monthly rate</span>}
                </header>
                <p className="bz-plan-price"><b>{fmt(price)}</b><span> in total</span></p>
                <p className="bz-plan-mo">{perMonth(price, p.months)} per month</p>
                <p className="bz-plan-note">
                  {save > 0 ? `${save}% under the 3-month rate` : 'The shortest plan on offer'}
                  {twoOff > 0 ? `. Two screens save ${fmt(twoOff)}` : ''}
                </p>
                <ul>
                  <li><IcTick width={18} height={18} />{screens} {screens === 1 ? 'screen' : 'screens'} at the same time</li>
                  {included.map((t) => <li key={t}><IcTick width={18} height={18} />{t}</li>)}
                </ul>
                <a className={p.recommended ? 'bz-btn bz-btn--chat' : 'bz-btn bz-btn--line'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Get started with the ${p.months}-month plan`}>Get started</a>
              </article>
            );
          })}
        </div>
      </Fade>
    </div>
  );
}
