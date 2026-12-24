import { Info } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';
import { SectionHeading } from './SectionHeading';
import './Collection.css';

export function Collection() {
  const { collection } = siteConfig;

  return (
    <section
      id="collection"
      className="section collection"
      aria-labelledby="collection-title"
    >
      <div className="container">
        <Reveal>
          <div className="collection__head">
            <SectionHeading
              eyebrow={collection.eyebrow}
              title={collection.title}
              lead={collection.lead}
              id="collection-title"
            />
            <p className="collection__note">
              <span className="collection__note-dot" aria-hidden="true" />
              {collection.note}
            </p>
          </div>
        </Reveal>

        <div className="collection__grid">
          {collection.items.map((item, index) => (
            <Reveal
              key={item.id}
              className="collection-card-wrap"
              delay={index * 70}
            >
              <article className={`collection-card collection-card--${item.id}`}>
                <ResponsiveImage
                  asset={item.image}
                  sizes="(max-width: 600px) 92vw, (max-width: 860px) 88vw, (max-width: 1280px) 54vw, 660px"
                  className="collection-card__img"
                />
                <div className="collection-card__content">
                  <span className="collection-card__tag">{item.english}</span>
                  <div className="collection-card__footer">
                    <h3 className="collection-card__title">{item.title}</h3>
                    <p className="collection-card__blurb">{item.blurb}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="collection__fineprint">
            <Info size={16} weight="bold" aria-hidden="true" />
            <span>{collection.disclaimer}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
