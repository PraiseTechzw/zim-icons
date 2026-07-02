import * as React from 'react';

export type GreatZimbabweMonumentProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
};

const GreatZimbabweMonument = ({ size = 24, width, height, color = 'currentColor', className }: GreatZimbabweMonumentProps) => {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="Great Zimbabwe Monument" role="img">
      <rect width="64" height="64" rx="12" fill={color} />
    </svg>
  );
};

export default GreatZimbabweMonument;
