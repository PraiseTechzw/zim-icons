import * as React from 'react';

export type TraditionalHutProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
};

const TraditionalHut = ({ size = 24, width, height, color = 'currentColor', className }: TraditionalHutProps) => {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="Traditional Hut" role="img">
      <rect width="64" height="64" rx="12" fill={color} />
    </svg>
  );
};

export default TraditionalHut;
