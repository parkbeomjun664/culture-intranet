const path = require('path');
const VueLoaderPlugin = require('vue-loader/lib/plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');


module.exports = {
    // entry file
    entry: './src/js/main.js',
    // 컴파일 + 번들링된 js 파일이 저장될 경로와 이름 지정
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'js/bundle.js'

       
    },
    module: {
        rules: [{
            test: /\.js$/,
            include: [
                path.resolve(__dirname, 'src/js')
            ],
            exclude: /node_modules/,
            use: {
                loader: 'babel-loader',
            }
        }, {
            test: /\.vue$/,
            include: [
                path.resolve(__dirname, 'src/components')
            ], 
            use: [ 
                "vue-loader"
            ]
        }, {
            test: /\.scss$/i,
            use:[
                'vue-style-loader',
                'css-loader',
                'sass-loader'
            ]
        }]
    },
    plugins: [
        new VueLoaderPlugin(),
        new CopyWebpackPlugin([{
            from: "./src/static/public",
            to: "./public"
        }]),
        new HtmlWebpackPlugin({
            template: './src/static/index.html'
        })
    ],
    resolve: {
        extensions: ['.vue', '.js'],
        alias: {
            '@': path.resolve(__dirname, 'src/'),
            'vue$': 'vue/dist/vue.esm.js'
        }
    },
    devtool: 'source-map',
    // https://webpack.js.org/concepts/mode/#mode-development
    mode: 'development'
};