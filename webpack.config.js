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
        filename: 'js/bundle.js',
        publicPath: '/'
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
            test: /\.css$/i,
            use: [
                'vue-style-loader',
                'css-loader'
            ]
        }, {
            test: /\.scss$/i,
            use:[
                'vue-style-loader',
                'css-loader',
                {
                    loader: 'sass-loader',
                    options: {
                        implementation: require('sass')
                    }
                }
            ]
        }, {
            test: /\.(png|jpe?g|gif|svg|woff2?|eot|ttf|otf)$/i,
            use: [{
                loader: 'file-loader',
                options: {
                    name: 'assets/[name].[hash:8].[ext]'
                }
            }]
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
    devServer: {
        // server/index.js 의 CORS 허용 Origin 과 맞춰야 한다.
        host: '127.0.0.1',
        port: 5500,
        hot: true,
        historyApiFallback: true
    },
    devtool: 'source-map',
    // https://webpack.js.org/concepts/mode/#mode-development
    mode: 'development'
};