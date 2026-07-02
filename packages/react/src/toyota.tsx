import * as React from 'react';

export type ToyotaProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
};

const Toyota = ({ size = 24, width, height, color = 'currentColor', className }: ToyotaProps) => {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="Toyota" role="img">
      <rect width="64" height="64" rx="12" fill={color} />
    </svg>
  );
};

export default Toyota;
