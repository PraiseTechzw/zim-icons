import * as React from 'react';

export type ParirenyatwaGroupOfHospitalsProps = {
  size?: number | string;
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
};

const ParirenyatwaGroupOfHospitals = ({ size = 24, width, height, color = 'currentColor', className }: ParirenyatwaGroupOfHospitalsProps) => {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="Parirenyatwa Group of Hospitals" role="img">
      <rect width="64" height="64" rx="12" fill={color} />
    </svg>
  );
};

export default ParirenyatwaGroupOfHospitals;
