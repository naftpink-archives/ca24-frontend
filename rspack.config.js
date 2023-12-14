const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');
const isDev = process.env.NODE_ENV === 'development';
const rspack = require("@rspack/core")

const {env} = process;


module.exports = {
    target: "web",
    experiments: {
        rspackFuture: {
            disableTransformByDefault: true,
        },
    },
    mode: isDev ? 'development' : 'production',
    module: {
        rules: [
            {
                test: /\.css$/,
                use: [
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: {
                                    tailwindcss: {},
                                    autoprefixer: {},
                                },
                            },
                        },
                    },
                ],
                type: 'css',
            },
            {
                test: /\.jsx$/,
                type: 'jsx',
            },
            {
                test: /\.tsx$/,
                type: 'tsx',
                use: {
                    loader: 'builtin:swc-loader',
                    transform: {
                        react: {
                            development: isDev,
                            refresh: isDev,
                        },
                    },
                }
            },
            {
                test: /\.ts$/,
                exclude: [/node_modules/],
                loader: 'builtin:swc-loader',
                options: {
                    sourceMap: true,
                    jsc: {
                        parser: {
                            syntax: 'typescript',
                        },
                    },
                },
                type: 'javascript/auto',
            },
            {
                test: /\.png$/,
                type: 'asset',
            },

        ],
    },
    plugins: [isDev && new ReactRefreshPlugin()].filter(Boolean),
};