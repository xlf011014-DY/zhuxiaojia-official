import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from '@phosphor-icons/react';
import { siteConfig, type NewsCategoryId, type NewsItem } from '../config/site';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { CopyToast } from './CopyToast';
import { assetUrl } from '../utils/asset';
import { PigNose, Sparkle } from './Decor';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';
import { SectionHeading } from './SectionHeading';
import './News.css';

const NEWS = siteConfig.news;
const OFFICIAL_DOUYIN = siteConfig.contacts.douyin[0];

function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  const label =
    NEWS.categories.find((category) => category.id === item.category)?.label ?? '快乐动态';

  return (
    <article className={`news-card${featured ? ' news-card--featured' : ''}`}>
      {item.image ? (
        <div className="news-card__media">
          <ResponsiveImage
            asset={item.image}
            sizes={
              featured
                ? '(max-width: 860px) 92vw, (max-width: 1280px) 52vw, 690px'
                : '(max-width: 760px) 92vw, (max-width: 1200px) 44vw, 380px'
            }
            className="news-card__img"
          />
        </div>
      ) : null}
      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="news-card__category">{label}</span>
          {item.date ? <span className="news-card__date">{item.date}</span> : null}
        </div>
        <h3 className="news-card__title">{item.title}</h3>
        <p className="news-card__summary">{item.summary}</p>
        {item.note ? <p className="news-card__note">{item.note}</p> : null}
        {item.href ? (
          <a
            className="news-card__link"
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            查看详情
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function News() {
  const [activeCategory, setActiveCategory] = useState<NewsCategoryId>('all');
  const { state: copyState, copy } = useCopyFeedback();
  const copyKey = 'news-douyin';
  const copied = copyState?.key === copyKey && copyState.status === 'success';

  const filteredItems = NEWS.items.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory,
  );
  const empty = NEWS.emptyStates[activeCategory];

  return (
    <section id="news" className="section news" aria-labelledby="news-title">
      <div className="container">
        <div className="news__top">
          <Reveal className="news__heading-reveal">
            <SectionHeading
              eyebrow={NEWS.eyebrow}
              title={NEWS.title}
              lead={NEWS.lead}
              id="news-title"
            />
          </Reveal>

          <Reveal delay={80}>
            <div
              className="news__tabs"
              role="group"
              aria-label="按分类查看快乐动态"
            >
              {NEWS.categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="news-tab"
                  aria-pressed={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="news__panel-reveal">
          {filteredItems.length > 0 ? (
            <div className="news__grid" key={activeCategory}>
              {filteredItems.map((item, index) => (
                <NewsCard item={item} featured={index === 0} key={item.id} />
              ))}
            </div>
          ) : (
            <div className="news__empty" key={activeCategory}>
              <div className="news__empty-copy">
                <p className="news__status">
                  <span className="news__status-dot" aria-hidden="true" />
                  {empty.label}
                </p>
                <h3 className="news__empty-title">{empty.title}</h3>
                <p className="news__empty-text">{empty.text}</p>

                {OFFICIAL_DOUYIN ? (
                  <div className="news__social">
                    <div className="news__social-actions">
                      <button
                        type="button"
                        className={`btn btn--primary news__copy${copied ? ' is-copied' : ''}`}
                        onClick={() =>
                          copy(
                            copyKey,
                            OFFICIAL_DOUYIN.id,
                            `已复制抖音号 ${OFFICIAL_DOUYIN.id}，打开抖音搜索即可`,
                          )
                        }
                      >
                        {copied ? (
                          <Check size={18} weight="bold" aria-hidden="true" />
                        ) : (
                          <Copy size={18} weight="bold" aria-hidden="true" />
                        )}
                        <span>{copied ? '已复制抖音号' : '复制抖音号'}</span>
                      </button>
                      <span className="news__douyin-id">
                        {OFFICIAL_DOUYIN.role}
                        <b>{OFFICIAL_DOUYIN.id}</b>
                      </span>
                    </div>
                    <p className="news__social-note">{NEWS.socialNote}</p>
                  </div>
                ) : null}
              </div>

              <div className="news-orbit" aria-hidden="true">
                <span className="news-orbit__ring news-orbit__ring--outer" />
                <span className="news-orbit__ring news-orbit__ring--inner" />
                <span className="news-orbit__core">
                  <img
                    src={assetUrl('/images/brand/logo-mark.webp')}
                    width="140"
                    height="140"
                    alt=""
                    loading="lazy"
                    draggable={false}
                  />
                </span>
                <span className="news-orbit__spark news-orbit__spark--pink">
                  <Sparkle size={42} />
                </span>
                <span className="news-orbit__spark news-orbit__spark--yellow">
                  <Sparkle size={32} />
                </span>
                <span className="news-orbit__spark news-orbit__spark--blue">
                  <Sparkle size={22} />
                </span>
                <span className="news-orbit__pill">HELLO!</span>
                <span className="news-orbit__nose">
                  <PigNose size={46} />
                </span>
              </div>
            </div>
          )}
        </Reveal>
      </div>

      <CopyToast state={copyState} />
    </section>
  );
}
