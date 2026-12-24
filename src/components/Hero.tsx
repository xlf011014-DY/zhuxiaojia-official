import { ArrowDown, MapPin } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { PigNose, Sparkle } from './Decor';
import { ResponsiveImage } from './ResponsiveImage';
import './Hero.css';

/**
 * Full-bleed illustrated brand backdrop with a centered information panel.
 * The copy panel sits over the empty blue band below the artwork so the
 * supplied illustration stays clear and unobstructed at every breakpoint.
 */
export function Hero() {
  const { hero } = siteConfig;
  const secondLine = hero.titleLines[1];
  const cutAt = Math.max(0, secondLine.length - 3);
  const secondLead = secondLine.slice(0, cutAt);
  const secondAccent = secondLine.slice(cutAt);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <ResponsiveImage
          asset={hero.image}
          sizes="100vw"
          className="hero__bg"
          loading="eager"
          priority
        />
        <span className="hero__veil" aria-hidden="true" />
      </div>

      <div className="container hero__panel-wrap">
        <div className="hero__panel">
          <p className="hero__kicker">
            <PigNose size={25} />
            <span>ZHUXIAOJIA · QUANZHOU</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">{hero.titleLines[0]}</span>
            <span className="hero__title-line">
              <span>{secondLead}</span>
              <span className="hero__joy">{secondAccent}</span>
            </span>
          </h1>

          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <a href="#about" className="btn btn--primary btn--lg">
              {hero.primaryCta}
              <ArrowDown size={19} weight="bold" aria-hidden="true" />
            </a>
            <a href="#stores" className="btn btn--ghost btn--lg">
              <MapPin size={19} weight="fill" aria-hidden="true" />
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="hero__highlights" aria-label="猪小夹里的快乐元素">
            {hero.highlights.map((highlight) => (
              <li key={highlight}>
                <Sparkle size={12} />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
