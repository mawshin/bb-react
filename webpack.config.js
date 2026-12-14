const path = require('path');

const srcPath = path.join(__dirname, 'source');
const buildPath = path.join(__dirname, 'public');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    context: srcPath,
    entry: {
      applicationHome: path.join(srcPath, 'js', 'application.js')
    },
    output: {
      path: buildPath,
      filename: 'js/bundle--[name].js'
    },
    devtool: isProduction ? false : 'inline-source-map',
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          exclude: /(node_modules|bower_components)/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                '@babel/preset-env',
                ['@babel/preset-react', { runtime: 'automatic', development: !isProduction }]
              ]
            }
          }
        },
        {
          test: /\.(eot|svg|ttf|woff|woff2)$/,
          type: 'asset/resource',
          generator: { filename: 'fonts/[name][ext]', publicPath: '../' }
        },
        {
          test: /\.scss$/,
          use: [
            'style-loader',
            'css-loader',
            {
              loader: 'sass-loader',
              options: {
                sassOptions: { style: 'expanded', loadPaths: [__dirname] }
              }
            }
          ]
        }
      ]
    },
    optimization: {
      // Replaces the old CommonsChunkPlugin: jquery, react and axios go into bundle--vendor.js
      splitChunks: {
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendor',
            chunks: 'all'
          }
        }
      }
    },
    devServer: {
      static: buildPath,
      historyApiFallback: true,
      open: true,
      port: 12000,
      compress: true
    }
  };
};
