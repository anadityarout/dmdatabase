const WebpackObfuscator = require('webpack-obfuscator');

module.exports = function override(config, env) {
    config.output = config.output || {};
    config.output.publicPath = env === 'production' ? 'auto' : '/';
    return config;
};