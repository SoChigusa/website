const CopyPlugin = require('copy-webpack-plugin');
const talks = require('./data/talks.json');

// Each talk is its own Vercel project serving the Slidev build under /talks/<slug>/.
// These rewrites show it on this site's domain (data/talks.json lists slug and deployment origin).
const talkRewrites = talks.flatMap(({ slug, origin }) => [
  { source: `/talks/${slug}`, destination: `${origin}/talks/${slug}/`, locale: false },
  { source: `/talks/${slug}/:path*`, destination: `${origin}/talks/${slug}/:path*`, locale: false },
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
  i18n: {
    locales: ['en', 'ja'],
    defaultLocale: 'en',
  },
}
