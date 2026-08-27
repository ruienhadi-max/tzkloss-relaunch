/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vollstatischer Export: kein Node zur Laufzeit, Auslieferung über all-inkl/Apache.
  output: 'export',
  trailingSlash: true,
  // Bei Static Export läuft kein Image-Optimizer. Die AVIF/WebP-Varianten
  // erzeugt scripts/build-images.mjs zur Buildzeit, ausgegeben wird <picture>.
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
};

export default nextConfig;
