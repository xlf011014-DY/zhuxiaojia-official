import { siteConfig } from '../config/site';
import { assetUrl } from '../utils/asset';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';
import { SectionHeading } from './SectionHeading';
import { Sparkle } from './Decor';
import { WordReveal } from './WordReveal';
import './About.css';

export function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={about.eyebrow}
            title={about.title}
            id="about-title"
          />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__media-reveal">
            <div className="about__media">
              <span className="about__checker checker" aria-hidden="true" />
              <figure className="about__photo">
                <ResponsiveImage
                  asset={about.image}
                  sizes="(max-width: 899px) 92vw, (max-width: 1280px) 42vw, 520px"
                  className="about__img"
                />
              </figure>
              <img
                className="about__stamp"
                src={assetUrl('/images/brand/logo-mark.webp')}
                width="108"
                height="108"
                alt=""
                aria-hidden="true"
                loading="lazy"
                draggable={false}
              />
              <Sparkle className="about__star" size={42} />
            </div>
          </Reveal>

          <div className="about__copy">
            <Reveal>
              <WordReveal lines={about.statementLines} className="about__statement" />
            </Reveal>

            <Reveal delay={90}>
              <div className="about__paragraphs">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="about__pillars">
              {about.pillars.map((pillar, index) => (
                <Reveal
                  className="pillar-wrap"
                  delay={index * 70}
                  key={pillar.title}
                >
                  <div className="pillar">
                    <Sparkle
                      className={`pillar__icon pillar__icon--${pillar.tone}`}
                      size={20}
                    />
                    <div>
                      <h3 className="pillar__title">{pillar.title}</h3>
                      <p className="pillar__text">{pillar.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
