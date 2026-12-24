import {
  GameController,
  Gift,
  HeartStraight,
  Storefront,
} from '@phosphor-icons/react';
import { siteConfig, type ExperienceIcon, type Tone } from '../config/site';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { Sparkle } from './Decor';
import './Experience.css';

function ExperienceGlyph({ icon }: { icon: ExperienceIcon }) {
  switch (icon) {
    case 'joystick':
      return <GameController size={31} weight="duotone" aria-hidden="true" />;
    case 'heart':
      return <HeartStraight size={31} weight="duotone" aria-hidden="true" />;
    case 'gift':
      return <Gift size={31} weight="duotone" aria-hidden="true" />;
    case 'space':
      return <Storefront size={31} weight="duotone" aria-hidden="true" />;
  }
}

function cardTone(tone: Tone): string {
  // The first three cards share a white surface; only their icon tile is tinted.
  return tone === 'deep' ? 'deep' : 'light';
}

export function Experience() {
  const { experience } = siteConfig;

  return (
    <section
      id="experiences"
      className="section experience"
      aria-labelledby="experience-title"
    >
      <span className="experience__checker checker" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={experience.eyebrow}
            title={experience.title}
            lead={experience.lead}
            id="experience-title"
          />
        </Reveal>

        <div className="experience__grid">
          {experience.items.map((item, index) => (
            <Reveal
              key={item.id}
              className="experience-card-wrap"
              delay={index * 80}
            >
              <article
                className={`experience-card experience-card--${cardTone(item.tone)} experience-card--tone-${item.tone}`}
              >
                <div className="experience-card__top">
                  <span className="experience-card__icon">
                    <ExperienceGlyph icon={item.icon} />
                  </span>
                  <Sparkle className="experience-card__spark" size={22} />
                </div>
                <div className="experience-card__body">
                  <h3 className="experience-card__title">{item.title}</h3>
                  <p className="experience-card__text">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
