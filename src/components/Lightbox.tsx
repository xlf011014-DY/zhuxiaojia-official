import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import type { GalleryItem } from '../config/site';
import { useScrollLock } from '../hooks/useScrollLock';
import { assetUrl } from '../utils/asset';
import { ResponsiveImage } from './ResponsiveImage';
import './Lightbox.css';

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  open: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Native <dialog> gallery: focus trap, inert background and focus restoration
 * come from the platform. Arrow keys switch photos; Escape closes.
 */
export function Lightbox({ items, index, open, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useScrollLock(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (items.length < 2) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((index + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((index - 1 + items.length) % items.length);
      } else if (event.key === 'Home') {
        event.preventDefault();
        onNavigate(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        onNavigate(items.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [index, items.length, onNavigate, open]);

  if (items.length === 0) return null;
  const safeIndex = Math.min(Math.max(index, 0), items.length - 1);
  const current = items[safeIndex];

  const goTo = (nextIndex: number) => onNavigate((nextIndex + items.length) % items.length);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-labelledby="lightbox-title"
      onCancel={handleCancel}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="lightbox__surface">
        <div className="lightbox__top">
          <div className="lightbox__brand">
            <img
              src={assetUrl('/images/brand/logo-mark.webp')}
              width="40"
              height="40"
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <span>
              <strong>猪小夹</strong>
              <small>门店实拍 · GALLERY</small>
            </span>
          </div>
          <button
            type="button"
            className="lightbox__close"
            aria-label="关闭图片预览"
            onClick={onClose}
          >
            <X size={24} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox__body">
          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--prev"
            aria-label="上一张图片"
            onClick={() => goTo(safeIndex - 1)}
          >
            <CaretLeft size={28} weight="bold" aria-hidden="true" />
          </button>

          <figure className="lightbox__figure">
            <ResponsiveImage
              key={current.id}
              asset={current.image}
              sizes="(max-width: 640px) 92vw, min(1080px, 82vw)"
              className={`lightbox__img lightbox__img--${current.id}`}
              loading={open ? 'eager' : 'lazy'}
              priority={open}
            />
            <figcaption className="lightbox__caption">
              <div className="lightbox__caption-text">
                <p className="lightbox__tag">{current.tag}</p>
                <h2 id="lightbox-title" className="lightbox__title">
                  {current.title}
                </h2>
                <p className="lightbox__desc">{current.caption}</p>
              </div>
              <span className="lightbox__count" aria-live="polite">
                {String(safeIndex + 1).padStart(2, '0')}
                <i aria-hidden="true">/</i>
                {String(items.length).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--next"
            aria-label="下一张图片"
            onClick={() => goTo(safeIndex + 1)}
          >
            <CaretRight size={28} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox__dots" aria-label="选择要查看的门店照片">
          {items.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className={`lightbox__dot${itemIndex === safeIndex ? ' is-active' : ''}`}
              aria-pressed={itemIndex === safeIndex}
              aria-label={`查看第 ${itemIndex + 1} 张：${item.title}`}
              onClick={() => onNavigate(itemIndex)}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
