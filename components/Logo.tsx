'use client';
import Image from 'next/image';

const sizes = {
  sm: { w: 140, h: 48 },
  md: { w: 170, h: 58 },
  lg: { w: 220, h: 75 },
};

export default function Logo({ size = 'md' }: { variant?: 'light' | 'dark'; size?: 'sm' | 'md' | 'lg' }) {
  const { w, h } = sizes[size] ?? sizes.md;
  return (
    <Image
      src="/image_profile.png"
      alt="GTO Auto Shop logo"
      width={w}
      height={h}
      style={{ display: 'block', objectFit: 'contain' }}
      priority
    />
  );
}
