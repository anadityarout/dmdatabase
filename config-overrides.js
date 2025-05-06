const WebpackObfuscator = require('webpack-obfuscator');

module.exports = function override(config, env) {
  if (env === 'production') {
    config.plugins.push(
      new WebpackObfuscator(
        {
          compact: true,
          controlFlowFlattening: true,
          stringArray: true,
          stringArrayEncoding: ['base64'],
          renameGlobals: true,
        },
        []
      )
    );
  }
  return config;
};
