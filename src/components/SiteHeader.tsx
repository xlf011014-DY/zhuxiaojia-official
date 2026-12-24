import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, List, MapPin, X } from '@phosphor-icons/react';
import { siteConfig, type NavHref } from '../config/site';
import { useScrollLock } from '../hooks/useScrollLock';
import { scrollToHash } from '../utils/scroll';
import { Brand } from './Brand';
import { PigNose } from './Decor';
import './SiteHeader.css';

const NAV = siteConfig.nav;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<NavHref>('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  useScrollLock(menuOpen);

  // A 20px sentinel at the top of the page replaces a scroll listener.
  useEffect(() => {
    const sentinel = document.getElementById('scroll-sentinel');
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Highlight the navigation item for the section crossing a reading line.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets: Array<{ element: Element; href: NavHref }> = [];

    NAV.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) targets.push({ element, href: item.href });
    });
    // The brand film is editorial content between 品牌介绍 and 潮玩精选.
    const film = document.getElementById('film');
    if (film) targets.push({ element: film, href: '#about' });
    const footer = document.querySelector('.site-footer');
    if (footer) targets.push({ element: footer, href: '#contact' });
    if (targets.length === 0) return;

    const hrefByElement = new Map(targets.map((target) => [target.element, target.href]));
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (!hit) return;
        const href = hrefByElement.get(hit.target);
        if (href) setActiveHref(href);
      },
      { rootMargin: '-38% 0px -57% 0px', threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target.element));
    return () => observer.disconnect();
  }, []);

  // Keep the native modal (focus trap, inert background, Escape) in sync.
  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  const handleMenuCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    setMenuOpen(false);
  };

  const handleMobileNavigate = (href: NavHref) => {
    setMenuOpen(false);
    // Let the dialog close, restore focus and unlock the page before scrolling.
    window.setTimeout(() => scrollToHash(href), 90);
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__shell">
          <Brand />

          <nav className="primary-nav" aria-label="主导航">
            <ul className="primary-nav__list">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    className="primary-nav__link"
                    href={item.href}
                    aria-current={activeHref === item.href ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a href="#stores" className="btn btn--primary btn--small header__cta">
              <MapPin size={17} weight="fill" aria-hidden="true" />
              <span>寻找门店</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="打开导航菜单"
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <List size={24} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <dialog
          ref={mobileDialogRef}
          id="mobile-menu"
          className="mobile-menu"
          aria-labelledby="mobile-menu-title"
          onCancel={handleMenuCancel}
          onClose={() => setMenuOpen(false)}
        >
          <div className="mobile-menu__inner">
            <div className="mobile-menu__top">
              <Brand onNavigate={handleMobileNavigate} loading="lazy" />
              <button
                type="button"
                className="mobile-menu__close"
                aria-label="关闭导航菜单"
                onClick={() => setMenuOpen(false)}
              >
                <X size={24} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="mobile-menu__body">
              <h2 id="mobile-menu-title" className="sr-only">
                站点导航
              </h2>
              <nav className="mobile-menu__nav" aria-label="移动端主导航">
                <ul>
                  {NAV.map((item, index) => (
                    <li
                      key={item.href}
                      style={{ '--i': index } as CSSProperties}
                    >
                      <a
                        href={item.href}
                        aria-current={activeHref === item.href ? 'location' : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          handleMobileNavigate(item.href);
                        }}
                      >
                        <span className="mobile-menu__link-label">
                          <PigNose size={23} />
                          {item.label}
                        </span>
                        <ArrowUpRight size={24} weight="bold" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-menu__foot">
                <a
                  href="#stores"
                  className="btn btn--primary btn--lg mobile-menu__cta"
                  onClick={(event) => {
                    event.preventDefault();
                    handleMobileNavigate('#stores');
                  }}
                >
                  <MapPin size={20} weight="fill" aria-hidden="true" />
                  寻找门店
                </a>
                <p className="mobile-menu__note">
                  {siteConfig.brand.city} · {siteConfig.brand.name} · {siteConfig.brand.english}
                </p>
              </div>
            </div>

            <span className="mobile-menu__checker checker" aria-hidden="true" />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
