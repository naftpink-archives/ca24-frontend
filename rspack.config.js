const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');
const isDev = process.env.NODE_ENV === 'development';

module.exports = {
    experiments: {
        rspackFuture: {
            disableTransformByDefault: true,
        },
    },
    // ...
    mode: isDev ? 'development' : 'production',
    module: {
        rules: [
            {
                test: /\.jsx$/,
                use: {
                    loader: 'builtin:swc-loader',
                    options: {
                        jsc: {
                            parser: {
                                syntax: 'ecmascript',
                                jsx: true,
                            },
                            transform: {
                                react: {
                                    development: isDev,
                                    refresh: isDev,
                                },
                            },
                        },
                    },
                },
            },
        ],
    },
    plugins: [isDev && new ReactRefreshPlugin()].filter(Boolean),
};