import { useState } from 'react';
import {
  ArrowUpRight,
  MagnifyingGlassPlus,
  NavigationArrow,
  Phone,
} from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { ResponsiveImage } from './ResponsiveImage';
import { assetUrl } from '../utils/asset';
import { SectionHeading } from './SectionHeading';
import { Lightbox } from './Lightbox';
import './StoreGallery.css';

function getMapUrl(address: string, city: string, configuredMapUrl: string): string | null {
  if (!address) return null;
  if (configuredMapUrl) return configuredMapUrl;

  // AMap's public URI search needs no API key. Add a real address first.
  const cityName = city.replace(/[·\s]/g, '') || '泉州';
  const keyword = `${siteConfig.brand.name} ${address}`;
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&city=${encodeURIComponent(cityName)}`;
}

export function StoreGallery() {
  const { store, contacts } = siteConfig;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const address = store.info.address.trim();
  const phone = contacts.phone.trim();
  const mapUrl = getMapUrl(address, store.info.city, store.info.mapUrl.trim());
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  const facts = [
    { label: '所在城市', value: store.info.city.trim(), pending: false },
    { label: '详细地址', value: address, pending: !address },
    { label: '营业时间', value: store.info.hours.trim(), pending: !store.info.hours.trim() },
    { label: '联系电话', value: phone, pending: !phone },
  ];

  return (
    <section id="stores" className="section stores" aria-labelledby="stores-title">
      <span className="stores__orbit" aria-hidden="true" />
      <div className="container">
        <div className="stores__head">
          <SectionHeading
            theme="dark"
            eyebrow={store.eyebrow}
            title={store.title}
            lead={store.lead}
            id="stores-title"
          />
          <p className="stores__hint">
            <MagnifyingGlassPlus size={18} weight="bold" aria-hidden="true" />
            {store.galleryHint}
          </p>
        </div>

        <div className="store-gallery">
          {store.gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`store-gallery__item store-gallery__item--${item.id}`}
              aria-label={`放大查看门店照片：${item.title}（${item.tag}）`}
              aria-haspopup="dialog"
              onClick={() => setActiveIndex(index)}
            >
              <ResponsiveImage
                asset={item.image}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 620px"
                className="store-gallery__img"
              />
              <span className="store-gallery__shade" aria-hidden="true" />
              <span className="store-gallery__meta">
                <span className="store-gallery__tag">{item.tag}</span>
                <span className="store-gallery__title">{item.title}</span>
              </span>
              <span className="store-gallery__zoom" aria-hidden="true">
                <MagnifyingGlassPlus size={21} weight="bold" />
              </span>
            </button>
          ))}
        </div>

        <div className="store-info">
          <div className="store-info__intro">
            <img
              src={assetUrl('/images/brand/logo-mark.webp')}
              width="52"
              height="52"
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
            />
            <div>
              <h3 className="store-info__title">{store.introTitle}</h3>
              <p className="store-info__sub">{store.introText}</p>
            </div>
          </div>

          <dl className="store-info__facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.pending ? (
                    <span className="fact__pending">{siteConfig.contact.pendingLabel}</span>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="store-info__actions">
            {mapUrl ? (
              <a
                className="btn btn--primary store-info__button"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <NavigationArrow size={19} weight="fill" aria-hidden="true" />
                地图导航
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--primary store-info__button"
                disabled
                aria-describedby="store-map-note"
              >
                <NavigationArrow size={19} weight="fill" aria-hidden="true" />
                地图导航
              </button>
            )}
            <p id="store-map-note" className="store-info__note">
              {mapUrl ? '将在新窗口打开地图' : '待补充真实地址后启用地图导航'}
            </p>

            {phone ? (
              <a className="btn btn--ghost store-info__button" href={phoneHref}>
                <Phone size={18} weight="fill" aria-hidden="true" />
                电话咨询
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <Lightbox
        items={store.gallery}
        index={activeIndex ?? 0}
        open={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
