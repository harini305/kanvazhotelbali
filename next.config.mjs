const keep = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
export default {
  images: { unoptimized: true }, devIndicators: false, poweredByHeader: false,
  headers: async () => [{ source: '/img/:path*', headers: keep }, { source: '/fonts/:path*', headers: keep }, { source: '/:f(logo.svg|logo-light.svg|share.jpg)', headers: keep }],
  redirects: async () => [['your-journey', 'resort'], ['sleep/:x*', 'rooms'], ['eat/:x*', 'eat'], ['wellness', 'wellness'], ['offers/kanvaz-rooftop-cinema', 'week'], ['offers/:x*', 'eat'], ['work-celebrate', 'plan'], ['kanvaz-reward', 'plan'], ['island-guide', 'resort'], ['privacy-policy', '']]
    .map(([a, b]) => ({ source: '/' + a, destination: a === 'privacy-policy' ? '/privacy' : '/#' + b, permanent: false })),
};
