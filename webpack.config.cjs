const path = require('path')
const HTMLWebpackPlugin = require('html-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const TerserWebpackPlugin = require('terser-webpack-plugin')
const ESLintPlugin = require('eslint-webpack-plugin')
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')

const cssLoader = (isDev, extra) => {
  const loaders = isDev
    ? ['style-loader', 'css-loader']
    : [MiniCssExtractPlugin.loader, 'css-loader']

  if (extra) {
    loaders.push(extra)
  }

  return loaders
}

const babelOptions = (extraPresets = []) => ({
  loader: 'babel-loader',
  options: {
    presets: [
      ...extraPresets,
      ['@babel/preset-env', {
        useBuiltIns: 'usage',
        corejs: 3,
      }],
    ],
  },
})

const plugins = (isDev, shouldAnalyze) => {
  const base = [
    new HTMLWebpackPlugin({
      template: path.resolve(__dirname, 'index.html'),
      inject: 'body',
      minify: isDev ? false : { collapseWhitespace: true },
    }),
    new CleanWebpackPlugin(),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'src/assets'),
          to: path.resolve(__dirname, 'dist/assets'),
          noErrorOnMissing: true,
        },
      ],
    }),
    new ESLintPlugin({
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      exclude: ['node_modules'],
      fix: false,
      emitError: true,
      emitWarning: true,
    }),
  ]

  if (!isDev) {
    base.push(new MiniCssExtractPlugin({
      filename: '[name].[contenthash].css',
    }))
  }

  if (shouldAnalyze) {
    base.push(new BundleAnalyzerPlugin({
      analyzerMode: 'server',
      openAnalyzer: true,
    }))
  }

  return base
}

module.exports = (env = {}, argv) => {
  const isDev = argv.mode === 'development'
  const shouldAnalyze = Boolean(env.analyze)

  return {
    context: path.resolve(__dirname),
    mode: isDev ? 'development' : 'production',
    entry: {
      main: ['./src/index.js'],
    },
    output: {
      filename: '[name].[contenthash].js',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/](lodash|jquery|react|react-dom)[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
      minimize: !isDev,
      minimizer: [
        new TerserWebpackPlugin({
          extractComments: false,
          terserOptions: {
            compress: {
              drop_console: !isDev,
            },
            output: {
              comments: /license/i,
            },
          },
        }),
        new CssMinimizerPlugin(),
      ],
    },
    devtool: isDev ? 'eval-source-map' : false,
    devServer: {
      port: 4200,
      hot: true,
      open: true,
      compress: true,
      historyApiFallback: true,
      static: {
        directory: path.resolve(__dirname, 'dist'),
      },
      proxy: [
        {
          context: ['/api'],
          target: 'http://localhost:3000',
        },
      ],
    },
    plugins: plugins(isDev, shouldAnalyze),
    module: {
      rules: [
        {
          test: /\.css$/,
          use: cssLoader(isDev),
        },
        {
          test: /\.s[ac]ss$/,
          use: cssLoader(isDev, 'sass-loader'),
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'assets/[name][hash][ext][query]',
          },
        },
        {
          test: /\.otf$/,
          type: 'asset/resource',
          generator: {
            filename: 'assets/fonts/[name][hash][ext][query]',
          },
        },
        {
          test: /\.m?js$/,
          exclude: /node_modules/,
          use: babelOptions(),
        },
        {
          test: /\.ts$/,
          exclude: /node_modules/,
          use: babelOptions(['@babel/preset-typescript']),
        },
        {
          test: /\.jsx$/,
          exclude: /node_modules/,
          use: babelOptions(['@babel/preset-react']),
        },
      ],
    },
  }
}
