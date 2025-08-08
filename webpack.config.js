

import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

 export default {
    entry:"./index.js",
    output:{
        filename:"webpack.bundle.js",
        path: path.resolve(__dirname, './dist'),
        clean:true
    },
    devServer:{
        static:"./dist",
        port:6969,
        hot:true,
        open:true
    },
    module:{
        rules:[
            {
                test:/\.(js|jsx)$/,
                exclude:[/node_modules/],
                use:{
                    loader:'babel-loader'
                }
            },
            {
                test:/\.(css|scss)$/,
                use:['style-loader','css-loader']
            }   
        ]
    },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
};