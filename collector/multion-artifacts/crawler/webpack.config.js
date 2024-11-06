import path from 'path';

export default {
  entry: './crawler.js',
  output: {
    filename: 'crawler.js',
    path: path.resolve('dist'),
    library: 'crawlerLibrary',
    libraryTarget: 'umd',  // Make it available globally as `crawlerLibrary`
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  mode: 'production',
};
