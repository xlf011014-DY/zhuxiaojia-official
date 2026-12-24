import { useEffect, useRef, useState } from 'react';

interface WordRevealProps {
  lines: [string[], string[]];
  className?: string;
}

/**
 * Each word lights up as it crosses the reading line. The container carries an
 * aria-label so assistive technology reads one clean sentence.
 */
export function WordReveal({ lines, className = '' }: WordRevealProps) {
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [lit, setLit] = useState<Set<number>>(() => new Set());
  const fullText = lines.map((line) => line.join('')).join('');

  useEffect(() => {
    const nodes = wordRefs.current.filter(
      (node): node is HTMLSpanElement => node !== null,
    );
    if (nodes.length === 0) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setLit(new Set(nodes.map((_, index) => index)));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisible: number[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isFinite(index)) newlyVisible.push(index);
          observer.unobserve(entry.target);
        }
        if (newlyVisible.length === 0) return;
        setLit((previous) => {
          const next = new Set(previous);
          newlyVisible.forEach((index) => next.add(index));
          return next;
        });
      },
      { threshold: 0.7, rootMargin: '0px 0px -12% 0px' },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  let wordIndex = -1;
  return (
    <p className={`word-reveal${className ? ` ${className}` : ''}`}>
      <span className="sr-only">{fullText}</span>
      {lines.map((line, lineIndex) => (
        <span className="word-reveal__line" aria-hidden="true" key={lineIndex}>
          {line.map((word) => {
            wordIndex += 1;
            const index = wordIndex;
            return (
              <span
                className={`word-reveal__word${lineIndex === 1 ? ' word-reveal__word--accent' : ''}${
                  lit.has(index) ? ' is-lit' : ''
                }`}
                data-index={index}
                key={`${index}-${word}`}
                ref={(node) => {
                  wordRefs.current[index] = node;
                }}
              >
                {word}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}
