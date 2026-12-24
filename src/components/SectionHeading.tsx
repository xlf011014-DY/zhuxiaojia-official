import { PigNose } from './Decor';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lead?: string;
  id: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading section-heading--${align} section-heading--${theme}${
        className ? ` ${className}` : ''
      }`}
    >
      <p className="section-heading__eyebrow">
        <PigNose className="section-heading__nose" size={25} />
        <span>{eyebrow}</span>
      </p>
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </header>
  );
}
