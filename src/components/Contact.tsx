import {
  Check,
  Copy,
  Handshake,
  Phone,
  TiktokLogo,
  WechatLogo,
} from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { CopyToast } from './CopyToast';
import { PigNose, Sparkle } from './Decor';
import { DouyinQrEntry } from './DouyinQrEntry';
import './Contact.css';

const CONTACT = siteConfig.contact;
const CONTACTS = siteConfig.contacts;

export function Contact() {
  const { state: copyState, copy } = useCopyFeedback();
  const wechat = CONTACTS.wechat.trim();
  const phone = CONTACTS.phone.trim();
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  const accent = CONTACT.title.slice(-2);
  const titleLead = CONTACT.title.slice(0, -2);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-banner">
          <span className="contact-banner__checker checker" aria-hidden="true" />
          <span className="contact-banner__star contact-banner__star--pink" aria-hidden="true">
            <Sparkle size={42} />
          </span>
          <span className="contact-banner__star contact-banner__star--yellow" aria-hidden="true">
            <Sparkle size={26} />
          </span>
          <span className="contact-banner__dot" aria-hidden="true" />

          <div className="contact-banner__copy">
            <p className="contact-banner__eyebrow">
              <PigNose size={26} />
              <span>{CONTACT.eyebrow}</span>
            </p>
            <h2 id="contact-title" className="contact-banner__title">
              {titleLead}
              <span className="contact-banner__accent">{accent}</span>
            </h2>
            <p className="contact-banner__subtitle">{CONTACT.subtitle}</p>
            <p className="contact-banner__desc">{CONTACT.description}</p>

            {phone ? (
              <div className="contact-franchise">
                <div className="contact-franchise__copy">
                  <span className="contact-franchise__eyebrow">
                    <Handshake size={18} weight="bold" aria-hidden="true" />
                    {CONTACT.franchise.eyebrow}
                  </span>
                  <p>{CONTACT.franchise.text}</p>
                </div>
                <a
                  className="contact-franchise__phone"
                  href={phoneHref}
                  aria-label={`${CONTACT.franchise.phoneLabel} ${phone}`}
                >
                  <span className="contact-franchise__phone-label">
                    {CONTACT.franchise.phoneLabel}
                  </span>
                  <span className="contact-franchise__number">
                    <Phone size={18} weight="fill" aria-hidden="true" />
                    {phone}
                  </span>
                </a>
              </div>
            ) : null}
          </div>

          <div className="contact-card">
            <div className="contact-card__head">
              <span className="contact-card__head-icon">
                <TiktokLogo size={24} weight="fill" aria-hidden="true" />
              </span>
              <div>
                <h3>{CONTACT.douyinTitle}</h3>
                <p>{CONTACT.douyinNote}</p>
              </div>
            </div>

            <ul className="contact-card__list">
              {CONTACTS.douyin.map((account) => {
                const key = `douyin-${account.id}`;
                const copied = copyState?.key === key && copyState.status === 'success';
                return (
                  <li key={account.id}>
                    <DouyinQrEntry
                      account={account}
                      variant="card"
                      copied={copied}
                      onCopy={() =>
                        copy(
                          key,
                          account.id,
                          `已复制 ${account.handle} 的抖音号，打开抖音搜索即可`,
                        )
                      }
                    />
                  </li>
                );
              })}
            </ul>

            {wechat ? (
              <button
                type="button"
                className="contact-direct"
                aria-label={`复制微信号 ${wechat}`}
                onClick={() => copy('wechat', wechat, `已复制微信号 ${wechat}`)}
              >
                <span className="contact-direct__icon">
                  <WechatLogo size={20} weight="fill" aria-hidden="true" />
                </span>
                <span className="contact-direct__body">
                  <small>微信</small>
                  <strong>{wechat}</strong>
                </span>
                {copyState?.key === 'wechat' && copyState.status === 'success' ? (
                  <Check size={18} weight="bold" aria-hidden="true" />
                ) : (
                  <Copy size={17} weight="bold" aria-hidden="true" />
                )}
              </button>
            ) : null}

            {phone ? (
              <a className="contact-direct" href={phoneHref}>
                <span className="contact-direct__icon">
                  <Phone size={19} weight="fill" aria-hidden="true" />
                </span>
                <span className="contact-direct__body">
                  <small>联系电话</small>
                  <strong>{phone}</strong>
                </span>
                <span className="contact-direct__action">拨打</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <CopyToast state={copyState} />
    </section>
  );
}
