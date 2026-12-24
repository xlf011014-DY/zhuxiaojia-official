import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, Copy, QrCode } from '@phosphor-icons/react';
import type { DouyinAccount } from '../config/site';
import { ResponsiveImage } from './ResponsiveImage';
import './DouyinQrEntry.css';

interface DouyinQrEntryProps {
  account: DouyinAccount;
  variant: 'card' | 'footer';
  copied?: boolean;
  onCopy?: () => void;
}

interface PopoverPosition {
  top: number;
  left: number;
  width: number;
  placement: 'top' | 'bottom';
}

/**
 * Clickable Douyin account with a hover/focus QR card. The QR card is rendered
 * in a portal so it is never clipped by the contact banner or footer.
 *
 * Desktop: hovering or focusing the account name reveals its QR card. Clicking
 * the name opens the real Douyin link. Touch and keyboard users can pin/unpin
 * the card with the adjacent QR button; Escape and outside clicks dismiss it.
 */
export function DouyinQrEntry({
  account,
  variant,
  copied = false,
  onCopy,
}: DouyinQrEntryProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState<PopoverPosition>({
    top: -9999,
    left: -9999,
    width: 248,
    placement: 'top',
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const popoverId = `douyin-qr-${variant}-${account.id}`;

  // Keep the floating card next to its trigger without being clipped.
  useLayoutEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const width = Math.min(248, window.innerWidth - 32);
      const height = popoverRef.current?.offsetHeight ?? 326;
      const gap = 12;

      let placement: 'top' | 'bottom' = 'top';
      let top = rect.top - height - gap;
      if (top < 12) {
        placement = 'bottom';
        top = rect.bottom + gap;
        if (top + height > window.innerHeight - 12) {
          top = Math.max(12, window.innerHeight - height - 12);
        }
      }

      const left = Math.min(
        Math.max(16, rect.left + rect.width / 2 - width / 2),
        window.innerWidth - width - 16,
      );

      setPosition((previous) =>
        previous.top === top &&
        previous.left === left &&
        previous.width === width &&
        previous.placement === placement
          ? previous
          : { top, left, width, placement },
      );
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  // Pin-until-dismissed mode closes on outside pointer down or Escape.
  useEffect(() => {
    if (!pinned) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setPinned(false);
      setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [pinned]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      setPinned(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const openOnHover = () => setOpen(true);
  const closeWhenUnpinned = () => {
    if (!pinned) setOpen(false);
  };
  const togglePinned = () => {
    setPinned((previous) => {
      const next = !previous;
      setOpen(next);
      return next;
    });
  };
  const handleRootBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (pinned) return;
    const next = event.relatedTarget as Node | null;
    if (!next || !rootRef.current?.contains(next)) setOpen(false);
  };

  const qrButton = (
    <button
      type="button"
      className={variant === 'card' ? 'douyin-entry__action' : 'douyin-entry__qr-icon'}
      aria-label={pinned ? `收起${account.role}二维码` : `查看${account.role}二维码`}
      aria-expanded={pinned}
      aria-controls={popoverId}
      onMouseEnter={openOnHover}
      onFocus={openOnHover}
      onClick={togglePinned}
    >
      <QrCode size={variant === 'card' ? 16 : 18} weight="bold" aria-hidden="true" />
      {variant === 'card' ? <span>二维码</span> : null}
    </button>
  );

  const popover = open
    ? createPortal(
        <div
          ref={popoverRef}
          id={popoverId}
          role="tooltip"
          className={`qr-popover qr-popover--${position.placement}`}
          style={{
            top: position.top,
            left: position.left,
            width: position.width,
          }}
        >
          <div className="qr-popover__head">
            <span>{account.role}</span>
            <span className="qr-popover__hint">扫码查看</span>
          </div>
          <ResponsiveImage
            asset={account.qr}
            sizes="232px"
            className="qr-popover__img"
            loading="eager"
          />
          <div className="qr-popover__meta">
            <strong>{account.handle}</strong>
            <span>抖音号 {account.id}</span>
          </div>
        </div>,
        document.body,
      )
    : null;

  if (variant === 'footer') {
    return (
      <div
        ref={rootRef}
        className="douyin-entry douyin-entry--footer"
        onMouseLeave={closeWhenUnpinned}
        onBlur={handleRootBlur}
      >
        <a
          ref={triggerRef}
          className="footer__account-link"
          href={account.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={open ? popoverId : undefined}
          onMouseEnter={openOnHover}
          onFocus={openOnHover}
        >
          <span className="footer__contact-role">{account.role}</span>
          <span className="footer__contact-line">
            <span>{account.handle}</span>
            <strong>{account.id}</strong>
          </span>
        </a>
        {qrButton}
        {popover}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="douyin-entry douyin-entry--card"
      onMouseLeave={closeWhenUnpinned}
      onBlur={handleRootBlur}
    >
      <div className="douyin-entry__identity">
        <a
          ref={triggerRef}
          className="douyin-entry__trigger"
          href={account.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={open ? popoverId : undefined}
          onMouseEnter={openOnHover}
          onFocus={openOnHover}
        >
          <span>{account.role}</span>
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
        <span className="douyin-entry__meta">
          <span className="douyin-entry__handle">{account.handle}</span>
          <span className="douyin-entry__id">抖音号 {account.id}</span>
        </span>
      </div>

      <div className="douyin-entry__actions">
        {qrButton}
        {onCopy ? (
          <button
            type="button"
            className={`douyin-entry__action douyin-entry__action--copy${copied ? ' is-copied' : ''}`}
            aria-label={`复制${account.role}抖音号 ${account.id}`}
            onClick={onCopy}
          >
            {copied ? (
              <Check size={16} weight="bold" aria-hidden="true" />
            ) : (
              <Copy size={15} weight="bold" aria-hidden="true" />
            )}
            <span>{copied ? '已复制' : '复制'}</span>
          </button>
        ) : null}
      </div>
      {popover}
    </div>
  );
}
