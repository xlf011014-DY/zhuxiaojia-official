import type { CSSProperties } from 'react';
import { ArrowDown, MapPin } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { assetUrl } from '../utils/asset';
import { PigNose, Sparkle } from './Decor';
import { ResponsiveImage } from './ResponsiveImage';
import './Hero.css';

export function Hero() {
  const { hero } = siteConfig;
  const secondLine = hero.titleLines[1];
  const cutAt = Math.max(0, secondLine.length - 3);
  const secondLead = secondLine.slice(0, cutAt);
  const secondAccent = secondLine.slice(cutAt);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__kicker hero-anim">
            <PigNose size={26} />
            <span>ZHUXIAOJIA · QUANZHOU</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span
              className="hero__title-line hero-anim"
              style={{ '--d': '80ms' } as CSSProperties}
            >
              {hero.titleLines[0]}
            </span>
            <span
              className="hero__title-line hero-anim"
              style={{ '--d': '170ms' } as CSSProperties}
            >
              <span>{secondLead}</span>
              <span className="hero__joy">{secondAccent}</span>
            </span>
          </h1>

          <p
            className="hero__subtitle hero-anim"
            style={{ '--d': '280ms' } as CSSProperties}
          >
            {hero.subtitle}
          </p>

          <div
            className="hero__actions hero-anim"
            style={{ '--d': '380ms' } as CSSProperties}
          >
            <a href="#about" className="btn btn--primary btn--lg">
              {hero.primaryCta}
              <ArrowDown size={19} weight="bold" aria-hidden="true" />
            </a>
            <a href="#stores" className="btn btn--ghost btn--lg">
              <MapPin size={19} weight="fill" aria-hidden="true" />
              {hero.secondaryCta}
            </a>
          </div>

          <ul
            className="hero__highlights hero-anim"
            style={{ '--d': '470ms' } as CSSProperties}
            aria-label="猪小夹里的快乐元素"
          >
            {hero.highlights.map((highlight) => (
              <li key={highlight}>
                <Sparkle size={12} />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="hero__visual hero-anim hero-anim--photo"
          style={{ '--d': '180ms' } as CSSProperties}
        >
          <span className="hero__halo" aria-hidden="true" />
          <span className="hero__checker checker" aria-hidden="true" />

          <Sparkle className="hero__star hero__star--yellow" size={42} />
          <Sparkle className="hero__star hero__star--pink" size={30} />
          <Sparkle className="hero__star hero__star--blue" size={22} />
          <span className="hero__dot" aria-hidden="true" />

          <p className="hero__hello">{hero.helloSticker}</p>

          <figure className="hero__photo-shell">
            <ResponsiveImage
              asset={hero.image}
              sizes="(max-width: 959px) 92vw, (max-width: 1320px) 46vw, 600px"
              className="hero__img"
              loading="eager"
              priority
            />
          </figure>

          <div className="hero__badge" title={hero.imageBadge}>
            <img
              src={assetUrl('/images/brand/logo-mark.webp')}
              width="52"
              height="52"
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <span className="hero__badge-type">
              <strong>猪小夹</strong>
              <small>ZHUXIAOJIA</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
