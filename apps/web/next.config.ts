import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
import type { NextConfig } from 'next';

const withVanillaExtract = createVanillaExtractPlugin();

const nextConfig: NextConfig = {
  // Static HTML export for Cloudflare Pages: no server-only features.
  output: 'export',
  images: { unoptimized: true },
  // @heyorca/ui ships .ts and .css.ts source, compiled here.
  transpilePackages: ['@heyorca/ui'],
  reactStrictMode: true,
};

export default withVanillaExtract(nextConfig);
