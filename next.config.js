const CopyPlugin = require('copy-webpack-plugin');
const talks = require('./data/talks.json');

// Each talk is its own Vercel project serving the Slidev build under /talks/<slug>/.
// These rewrites show it on this site's domain (data/talks.json lists slug and deployment origin).
// Next.js matches them with and without a locale prefix; external destinations get no prefix.
const talkRewrites = talks.flatMap(({ slug, origin }) => [
  { source: `/talks/${slug}`, destination: `${origin}/talks/${slug}/` },
  { source: `/talks/${slug}/:path*`, destination: `${origin}/talks/${slug}/:path*` },
]);

module.exports = {
  //...
  webpack: (config) => {
    config.module.rules.push({
      test: /\.pdf$/,
      use: [
        {
          loader: 'file-loader',
          options: {
            name: 'public/[name].[ext]',
          },
        },
      ],
    });

    config.plugins.push(
      new CopyPlugin({
        patterns: [
          { from: 'research/cv.pdf', to: 'public/cv.pdf' },
          { from: 'research/cv.pdf', to: 'public/ja/cv.pdf' },
        ],
      }),
    );

    return config;
  },
  async rewrites() {
    return talkRewrites;
  },
  // Talk pages have no Japanese version; drop the locale prefix.
  async redirects() {
    return [{ source: '/ja/talks/:path*', destination: '/talks/:path*', locale: false, permanent: false }];
  },
  i18n: {
    locales: ['en', 'ja'],
    defaultLocale: 'en',
  },
}
