import { ArrowUp, MapPin } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { Brand } from './Brand';
import { DouyinQrEntry } from './DouyinQrEntry';
import './SiteFooter.css';

export function SiteFooter() {
  const { brand, nav, contacts, footer, legal } = siteConfig;
  const year = new Date().getFullYear();
  const hasLegal = Boolean(legal.companyName || legal.icp || legal.publicSecurityRecord);

  return (
    <footer className="site-footer" aria-label="页脚">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Brand theme="dark" loading="lazy" />
            <p className="footer__slogan">{brand.slogan}</p>
            <p className="footer__blurb">{footer.blurb}</p>
          </div>

          <nav className="footer__nav" aria-label="页脚导航">
            <h2 className="footer__heading">{footer.navTitle}</h2>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <h2 className="footer__heading">{footer.contactTitle}</h2>
            <ul className="footer__contact-list">
              {contacts.douyin.map((account) => (
                <li key={account.id}>
                  <DouyinQrEntry account={account} variant="footer" />
                </li>
              ))}
              {contacts.wechat.trim() ? (
                <li>
                  <span className="footer__contact-role">微信</span>
                  <span className="footer__contact-line">
                    <strong>{contacts.wechat.trim()}</strong>
                  </span>
                </li>
              ) : null}
              {contacts.phone.trim() ? (
                <li>
                  <span className="footer__contact-role">联系电话</span>
                  <span className="footer__contact-line">
                    <a href={`tel:${contacts.phone.replace(/[^\d+]/g, '')}`}>
                      {contacts.phone.trim()}
                    </a>
                  </span>
                </li>
              ) : null}
            </ul>
            <p className="footer__city">
              <MapPin size={16} weight="fill" aria-hidden="true" />
              {brand.city} · {brand.category}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__legal">
            <p>
              © {year} {brand.name} {brand.english}
            </p>
            {hasLegal ? (
              <p className="footer__legal-links">
                {legal.companyName ? <span>{legal.companyName}</span> : null}
                {legal.icp ? (
                  legal.icpUrl ? (
                    <a href={legal.icpUrl} target="_blank" rel="noopener noreferrer">
                      {legal.icp}
                    </a>
                  ) : (
                    <span>{legal.icp}</span>
                  )
                ) : null}
                {legal.publicSecurityRecord ? (
                  <span>{legal.publicSecurityRecord}</span>
                ) : null}
              </p>
            ) : null}
          </div>

          <a href="#home" className="footer__top-link">
            回到顶部
            <ArrowUp size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
      {/* Quiet personal watermark — tucked into the footer's bottom-right padding. */}
      <span className="footer__watermark" aria-hidden="true">
        翎
      </span>
    </footer>
  );
}
