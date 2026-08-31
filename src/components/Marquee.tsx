import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  itemClassName?: string;
  ariaLabel?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  duration = 36,
  reverse = false,
  pauseOnHover = true,
  className = '',
  itemClassName = '',
  ariaLabel,
}) => {
  const items = React.Children.toArray(children);
  const trackStyle = { '--marquee-duration': `${duration}s` } as React.CSSProperties;

  return (
    <div
      className={`marquee ${pauseOnHover ? 'pause-on-hover' : ''} ${className}`}
      role={ariaLabel ? 'region' : undefined}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`} style={trackStyle}>
        <div className="marquee-group">
          {items.map((child, index) => (
            <div key={`a-${index}`} className={`marquee-item ${itemClassName}`}>
              {child}
            </div>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {items.map((child, index) => (
            <div key={`b-${index}`} className={`marquee-item ${itemClassName}`}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};