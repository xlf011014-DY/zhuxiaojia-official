import {
  ArrowUpRight,
  Coins,
  GameController,
  Ticket,
} from '@phosphor-icons/react';
import { ipManual } from '../config/ipManual';
import { PigNose, Sparkle } from './Decor';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import './IpManual.css';

interface SubHeadingProps {
  eyebrow: string;
  title: string;
  lead?: string;
  id: string;
}

function SubHeading({ eyebrow, title, lead, id }: SubHeadingProps) {
  return (
    <header className="ip-subhead">
      <p className="ip-subhead__eyebrow">
        <PigNose size={22} />
        <span>{eyebrow}</span>
      </p>
      <h3 className="ip-subhead__title" id={id}>
        {title}
      </h3>
      {lead ? <p className="ip-subhead__lead">{lead}</p> : null}
    </header>
  );
}

/**
 * The public-facing edit of the supplied 《躺平猪手册全案》. It gathers the
 * manual's character poses, slogan typography, colours, posters, applications
 * and play/price page into one numbered-free, editorial section. All artwork
 * is derived from the PDF; nothing is redrawn.
 */
export function IpManual() {
  const {
    eyebrow,
    title,
    lead,
    spotlight,
    gallery,
    sloganStrip,
    extension,
    colors,
    attitude,
    applications,
    playbook,
    sourceNote,
  } = ipManual;

  return (
    <section id="ip-world" className="section ip-world" aria-labelledby="ip-title">
      <span className="ip-world__halftone" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} lead={lead} id="ip-title" />
        </Reveal>

        {/* ---------- Brand gallery spotlight ---------- */}
        <Reveal className="ip-spotlight-wrap" delay={60}>
          <div className="ip-spotlight">
            <div className="ip-spotlight__copy">
              <p className="ip-spotlight__label">{spotlight.label}</p>
              <h3 className="ip-spotlight__title">
                {spotlight.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p className="ip-spotlight__text">{spotlight.text}</p>
              <p className="ip-spotlight__quote">
                <Sparkle size={15} />
                <span>{spotlight.quote}</span>
              </p>
              <ul className="ip-chips" aria-label="品牌口号">
                {spotlight.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </div>
            <div className="ip-spotlight__art">
              <span className="ip-spotlight__ring" aria-hidden="true" />
              <img
                className="ip-spotlight__pig"
                src={spotlight.image}
                alt={spotlight.alt}
                width="760"
                height="953"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span className="ip-spotlight__badge" aria-hidden="true">
                {spotlight.badge}
              </span>
              <Sparkle className="ip-spotlight__star" size={36} />
            </div>
          </div>
        </Reveal>

        {/* ---------- Character gallery ---------- */}
        <div className="ip-block" role="group" aria-labelledby="ip-gallery-title">
          <Reveal>
            <SubHeading
              eyebrow={gallery.eyebrow}
              title={gallery.title}
              lead={gallery.lead}
              id="ip-gallery-title"
            />
          </Reveal>
          <div className="ip-poses">
            {gallery.items.map((pose, index) => (
              <Reveal
                key={pose.id}
                className="ip-pose-wrap"
                delay={Math.min(index, 2) * 70}
              >
                <article className={`ip-pose ip-pose--${pose.tone}`}>
                  <div className="ip-pose__art">
                    <img
                      src={pose.image}
                      alt={pose.alt}
                      width={pose.width}
                      height={pose.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <div className="ip-pose__copy">
                    <span className="ip-pose__tag">{pose.tag}</span>
                    <h4 className="ip-pose__title">{pose.title}</h4>
                    <p className="ip-pose__text">{pose.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ---------- Slogan strip ---------- */}
        <Reveal>
          <figure className="ip-slogan">
            <img
              src={sloganStrip.image}
              alt={sloganStrip.alt}
              width="1500"
              height="220"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <figcaption>{sloganStrip.caption}</figcaption>
          </figure>
        </Reveal>

        {/* ---------- Brand extension posters ---------- */}
        <div className="ip-block" role="group" aria-labelledby="ip-extension-title">
          <Reveal>
            <SubHeading
              eyebrow={extension.eyebrow}
              title={extension.title}
              lead={extension.lead}
              id="ip-extension-title"
            />
          </Reveal>

          <Reveal className="ip-feature-wrap" delay={60}>
            <article className="ip-feature">
              <div className="ip-feature__media">
                <img
                  src={extension.feature.image}
                  alt={extension.feature.alt}
                  width={extension.feature.width}
                  height={extension.feature.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <div className="ip-feature__copy">
                <div className="ip-feature__heading">
                  <span className="ip-poster-tag">{extension.feature.tag}</span>
                  <h4 className="ip-feature__title">{extension.feature.title}</h4>
                </div>
                <p className="ip-feature__text">{extension.feature.text}</p>
              </div>
            </article>
          </Reveal>

          <div className="ip-extension-grid">
            {extension.items.map((poster, index) => (
              <Reveal
                key={poster.title}
                className="ip-poster-wrap"
                delay={index * 80}
              >
                <article className="ip-poster">
                  <div className="ip-poster__media">
                    <img
                      src={poster.image}
                      alt={poster.alt}
                      width={poster.width}
                      height={poster.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <div className="ip-poster__copy">
                    <span className="ip-poster-tag">{poster.tag}</span>
                    <h4 className="ip-poster__title">{poster.title}</h4>
                    <p className="ip-poster__text">{poster.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ---------- Brand colour + attitude ---------- */}
        <div className="ip-block ip-values">
          <Reveal className="ip-values__col">
            <div className="ip-colors">
              <p className="ip-colors__eyebrow">{colors.eyebrow}</p>
              <h3 className="ip-colors__title">{colors.title}</h3>
              <p className="ip-colors__text">{colors.text}</p>
              <ul className="ip-swatches">
                {colors.swatches.map((swatch) => (
                  <li className="ip-swatch" key={swatch.hex}>
                    <span
                      className={`ip-swatch__chip${swatch.light ? ' is-light' : ''}`}
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="ip-swatch__name">{swatch.name}</span>
                    <span className="ip-swatch__hex">{swatch.hex}</span>
                    <span className="ip-swatch__mood">{swatch.text}</span>
                  </li>
                ))}
              </ul>
              <p className="ip-colors__note">{colors.note}</p>
            </div>
          </Reveal>

          <Reveal className="ip-values__col" delay={90}>
            <div className="ip-attitude">
              <Sparkle className="ip-attitude__star" size={52} />
              <p className="ip-attitude__eyebrow">{attitude.eyebrow}</p>
              <h3 className="ip-attitude__title">{attitude.title}</h3>
              <p className="ip-attitude__slogans">
                {attitude.slogans.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <div className="ip-attitude__aside">
                <strong>{attitude.aside}</strong>
                <span>{attitude.asideZh}</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ---------- Brand applications ---------- */}
        <div className="ip-block" role="group" aria-labelledby="ip-apps-title">
          <Reveal>
            <SubHeading
              eyebrow={applications.eyebrow}
              title={applications.title}
              lead={applications.lead}
              id="ip-apps-title"
            />
          </Reveal>
          <div className="ip-apps">
            {applications.items.map((item, index) => (
              <Reveal key={item.name} className="ip-app-wrap" delay={index * 80}>
                <article className="ip-app">
                  <div className="ip-app__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="1200"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <h4 className="ip-app__name">{item.name}</h4>
                  <p className="ip-app__text">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="ip-apps__note">{applications.disclaimer}</p>
        </div>

        {/* ---------- Playbook: steps, redemption rules, price menu ---------- */}
        <div className="ip-block ip-play" role="group" aria-labelledby="ip-play-title">
          <Reveal>
            <SubHeading
              eyebrow={playbook.eyebrow}
              title={playbook.title}
              lead={playbook.lead}
              id="ip-play-title"
            />
          </Reveal>

          <div className="ip-playbook">
            <Reveal className="ip-playbook__col">
              <div className="ip-playbook__card">
                <div className="ip-rule-group">
                  <h4 className="ip-rule-title">
                    <GameController size={22} weight="duotone" aria-hidden="true" />
                    {playbook.stepsTitle}
                  </h4>
                  <ol className="ip-steps">
                    {playbook.steps.map((step, index) => (
                      <li key={step}>
                        <span className="ip-step-no" aria-hidden="true">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="ip-rule-group ip-rule-group--rules">
                  <h4 className="ip-rule-title">
                    <Ticket size={22} weight="duotone" aria-hidden="true" />
                    {playbook.rulesTitle}
                  </h4>
                  <ul className="ip-rules">
                    {playbook.rules.map((rule) => (
                      <li key={rule}>
                        <span className="ip-rule-dot" aria-hidden="true" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal className="ip-playbook__col" delay={90}>
              <aside className="ip-prices" aria-labelledby="ip-price-title">
                <div className="ip-prices__head">
                  <div>
                    <p className="ip-prices__eyebrow">PRICE MENU</p>
                    <h4 className="ip-prices__title" id="ip-price-title">
                      {playbook.priceTitle}
                    </h4>
                  </div>
                  <Coins className="ip-prices__icon" size={42} weight="duotone" aria-hidden="true" />
                </div>
                <ul className="ip-price-list">
                  {playbook.packages.map((pkg) => (
                    <li className="ip-price" key={pkg.tier}>
                      <span className="ip-price__tier">{pkg.tier}</span>
                      <span className="ip-price__coins">{pkg.coins}</span>
                      <span className="ip-price__label">会员套餐</span>
                      <span className="ip-price__price">
                        <small>¥</small>
                        {pkg.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="ip-prices__note">{playbook.priceLabel}</p>
              </aside>
            </Reveal>
          </div>

          <Reveal>
            <p className="ip-playbook__note">{playbook.disclaimer}</p>
          </Reveal>
        </div>

        {/* ---------- Closing invitation + provenance ---------- */}
        <Reveal>
          <div className="ip-world__cta">
            <div>
              <p className="ip-world__cta-title">想亲手夹一次？</p>
              <p className="ip-world__cta-text">把期待、惊喜和陪伴，带进线下的蓝白快乐空间。</p>
            </div>
            <a href="#stores" className="btn btn--primary btn--lg">
              查看门店信息
              <ArrowUpRight size={19} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <p className="ip-world__source">
          <PigNose size={17} />
          <span>{sourceNote}</span>
        </p>
      </div>
    </section>
  );
}
