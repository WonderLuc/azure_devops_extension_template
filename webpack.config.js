const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

let entries = {Tab: './src/Tab/index.js', Hub: './src/Hub/index.js'}

module.exports = {
  entry: entries,
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name]/[name].js',
    library: {
      type: 'this'
    },
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/[name][ext]'
        }
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx']
  },
  plugins: [
        new CopyWebpackPlugin({
          patterns: [
            { from: '**/**/*.html', context: 'src'},
            { from: 'images', to: 'images' }  
          ],
        }),
      ],
  mode: 'production'
};