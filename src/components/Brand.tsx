import type { MouseEvent } from 'react';
import type { NavHref } from '../config/site';
import { assetUrl } from '../utils/asset';

interface BrandProps {
  theme?: 'light' | 'dark';
  className?: string;
  onNavigate?: (href: NavHref) => void;
  loading?: 'eager' | 'lazy';
}

/** Text lockup beside the real circular emblem lifted from the shop sign. */
export function Brand({
  theme = 'light',
  className = '',
  onNavigate,
  loading = 'eager',
}: BrandProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('#home');
  };

  return (
    <a
      className={`brand brand--${theme}${className ? ` ${className}` : ''}`}
      href="#home"
      aria-label="猪小夹 ZHUXIAOJIA · 返回首页"
      onClick={handleClick}
    >
      <img
        className="brand__mark"
        src={assetUrl('/images/brand/logo-mark.webp')}
        width="320"
        height="320"
        alt=""
        aria-hidden="true"
        loading={loading}
        decoding="async"
        draggable={false}
      />
      <span className="brand__type" aria-hidden="true">
        <span className="brand__name">猪小夹</span>
        <span className="brand__en">ZHUXIAOJIA</span>
      </span>
    </a>
  );
}
