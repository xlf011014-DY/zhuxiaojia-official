import { useRef, useState } from 'react';
import { ArrowDown, Play, SpeakerHigh } from '@phosphor-icons/react';
import { siteConfig } from '../config/site';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { Sparkle } from './Decor';
import './BrandFilm.css';

export function BrandFilm() {
  const { film } = siteConfig;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setStarted(true);
    } catch {
      // Native controls stay available if playback is blocked.
    }
  };

  return (
    <section id="film" className="section brand-film" aria-labelledby="film-title">
      <span className="brand-film__glow" aria-hidden="true" />
      <div className="container">
        <div className="brand-film__grid">
          <div className="brand-film__copy">
            <Reveal>
              <SectionHeading
                theme="dark"
                eyebrow={film.eyebrow}
                title={film.title}
                lead={film.lead}
                id="film-title"
              />
            </Reveal>

            <Reveal delay={90}>
              <ul className="brand-film__chapters" aria-label="短片里会看到">
                {film.chapters.map((chapter, index) => (
                  <li key={chapter}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {chapter}
                  </li>
                ))}
              </ul>

              <p className="brand-film__meta">
                <SpeakerHigh size={16} weight="fill" aria-hidden="true" />
                <span>{film.meta}</span>
              </p>

              <a className="brand-film__link" href="#stores">
                看完短片，去门店展示逛逛
                <ArrowDown size={16} weight="bold" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <Reveal className="brand-film__visual" delay={150}>
            <span className="brand-film__checker checker" aria-hidden="true" />
            <Sparkle className="brand-film__star brand-film__star--yellow" size={34} />
            <Sparkle className="brand-film__star brand-film__star--pink" size={24} />

            <div className="brand-film__frame">
              <video
                ref={videoRef}
                className="brand-film__video"
                controls
                playsInline
                preload="metadata"
                poster={film.poster}
                width={720}
                height={1280}
                aria-label={film.videoLabel}
                onPlay={() => setStarted(true)}
                onEnded={() => setStarted(false)}
              >
                <source src={film.videoMp4} type="video/mp4" />
                您的浏览器暂不支持内嵌视频，请更新浏览器后重试。
              </video>

              <span className="brand-film__badge">{film.badge}</span>
              <span className="brand-film__duration">{film.duration}</span>

              {!started ? (
                <button
                  type="button"
                  className="brand-film__play"
                  aria-label={film.playLabel}
                  onClick={handlePlay}
                >
                  <span className="brand-film__play-icon">
                    <Play size={30} weight="fill" aria-hidden="true" />
                  </span>
                  <span className="brand-film__play-label">{film.playLabel}</span>
                </button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
