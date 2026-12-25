import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from 'react';
import { ArrowDown, MapPin } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import {
  HERO_ART_HEIGHT,
  HERO_ART_WIDTH,
  heroLayers,
} from '../config/heroLayers.generated';
import { assetUrl } from '../utils/asset';
import { ResponsiveImage } from './ResponsiveImage';
import './Hero.css';

/**
 * Motion values for the separated illustration layers. Declared here (not in
 * generated geometry) because depth and idle timing are art direction, not
 * image-processing output. All layers drift a few pixels against the pointer;
 * the closer pigs travel further than the clouds.
 */
const LAYER_MOTION: Record<
  string,
  {
    dx: number;
    dy: number;
    z: number;
    floatY: number;
    floatDelay: string;
    floatDuration: string;
  }
> = {
  'cloud-top-left': { dx: -6, dy: -3, z: 1, floatY: -4, floatDelay: '-1.3s', floatDuration: '8.6s' },
  'cloud-top': { dx: -4, dy: -2, z: 2, floatY: -3, floatDelay: '-0.7s', floatDuration: '7.1s' },
  'cloud-left': { dx: -8, dy: -4, z: 3, floatY: -3, floatDelay: '-2.1s', floatDuration: '7.6s' },
  'cloud-mid': { dx: -5, dy: -3, z: 3, floatY: -3, floatDelay: '-1.1s', floatDuration: '6.9s' },
  'cloud-right': { dx: -4, dy: -2, z: 1, floatY: -2, floatDelay: '-0.4s', floatDuration: '7.4s' },
  'pig-main': { dx: -14, dy: -8, z: 4, floatY: -4, floatDelay: '-1.6s', floatDuration: '8.8s' },
  'pig-box': { dx: -10, dy: -6, z: 5, floatY: -3, floatDelay: '-0.9s', floatDuration: '8.1s' },
};

/**
 * Hero: the supplied brand banner stays full-bleed and unblurred. Its two pigs
 * and clouds are transparent cut-outs layered over a reconstructed sky, so the
 * illustration can breathe with a small pointer parallax while the copy sits
 * directly on the blue whitespace below — no white card, no split layout.
 */
export function Hero() {
  const { hero } = siteConfig;
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const secondLine = hero.titleLines[1];
  const cutAt = Math.max(0, secondLine.length - 3);
  const secondLead = secondLine.slice(0, cutAt);
  const secondAccent = secondLine.slice(cutAt);

  // Emulate object-fit: cover + object-position: center 42% for the whole art
  // box so every layer stays pixel-aligned with the background at any width.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const art = artRef.current;
    if (!stage || !art) return;

    const update = () => {
      const { width, height } = stage.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.max(width / HERO_ART_WIDTH, height / HERO_ART_HEIGHT);
      const scaledHeight = HERO_ART_HEIGHT * scale;
      const crop = Math.max(0, scaledHeight - height);
      // With the art centered, shifting it down by 8% of the cropped height
      // puts the visible window at 42% vertical (same as the old object-position).
      const shiftY = crop * 0.08;
      art.style.setProperty('--art-scale', scale.toFixed(5));
      art.style.setProperty('--art-shift-y', `${shiftY.toFixed(2)}px`);
      art.classList.add('is-ready');
    };

    update();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(stage);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  // Gentle pointer parallax: fine pointers only, never under reduced motion.
  // Styles are written straight onto each layer (not via a parent variable).
  useEffect(() => {
    const heroNode = heroRef.current;
    const artNode = artRef.current;
    if (!heroNode || !artNode) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const layers = Array.from(
      artNode.querySelectorAll<HTMLElement>('.hero__layer'),
    ).map((element) => ({
      element,
      dx: Number(element.dataset.depthX) || 0,
      dy: Number(element.dataset.depthY) || 0,
    }));

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const apply = () => {
      for (const { element, dx, dy } of layers) {
        element.style.transform = `translate3d(${(currentX * dx).toFixed(2)}px, ${(
          currentY * dy
        ).toFixed(2)}px, 0)`;
      }
    };
    const tick = () => {
      raf = 0;
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      // Snap the final hundredths so layers sit exactly at rest when the
      // pointer has left, then stop the loop.
      if (targetX === 0 && Math.abs(currentX) < 0.04) currentX = 0;
      if (targetY === 0 && Math.abs(currentY) < 0.04) currentY = 0;
      apply();
      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        raf = requestAnimationFrame(tick);
      }
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      const rect = heroNode.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      wake();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      wake();
    };
    const onVisibility = () => {
      if (!document.hidden) return;
      targetX = 0;
      targetY = 0;
      currentX = 0;
      currentY = 0;
      apply();
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    heroNode.addEventListener('pointermove', onMove, { passive: true });
    heroNode.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      heroNode.removeEventListener('pointermove', onMove);
      heroNode.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf) cancelAnimationFrame(raf);
      for (const { element } of layers) element.style.transform = '';
    };
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__stage" ref={stageRef}>
        <div className="hero__art" ref={artRef}>
          <ResponsiveImage
            asset={hero.image}
            sizes="100vw"
            className="hero__bg"
            loading="eager"
            priority
          />
          {heroLayers.map((layer) => {
            const motion = LAYER_MOTION[layer.id];
            const style = {
              left: layer.left,
              top: layer.top,
              width: layer.width,
              height: layer.height,
              zIndex: motion.z,
              '--float-y': `${motion.floatY}px`,
              '--float-delay': motion.floatDelay,
              '--float-duration': motion.floatDuration,
            } as CSSProperties;
            return (
              <span
                key={layer.id}
                className={`hero__layer hero__layer--${layer.id}`}
                data-depth-x={motion.dx}
                data-depth-y={motion.dy}
                style={style}
                aria-hidden="true"
              >
                <img
                  className="hero__layer-img"
                  src={assetUrl(layer.path)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </span>
            );
          })}
        </div>
      </div>

      <div className="container hero__copy">
        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line">{hero.titleLines[0]}</span>
          <span className="hero__title-line">
            <span>{secondLead}</span>
            <span className="hero__joy">{secondAccent}</span>
          </span>
        </h1>

        <p className="hero__subtitle">{hero.subtitle}</p>

        <div className="hero__actions">
          <a href="#about" className="btn btn--primary btn--lg">
            {hero.primaryCta}
            <ArrowDown size={19} weight="bold" aria-hidden="true" />
          </a>
          <a href="#stores" className="btn btn--ghost btn--lg">
            <MapPin size={19} weight="fill" aria-hidden="true" />
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
