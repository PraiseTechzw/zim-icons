import * as React from 'react';

export type ZetdcProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
};

const Zetdc = ({ size = 24, width, height, color = 'currentColor', className }: ZetdcProps) => {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="ZETDC" role="img">
      <rect width="64" height="64" rx="12" fill={color} />
    </svg>
  );
};

export default Zetdc;
