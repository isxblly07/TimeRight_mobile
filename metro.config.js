const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.watchFolders = [__dirname];

config.watcher = {
  watchman: {
    deferStates: [],
  },
  additionalExts: ['mjs', 'cjs'],
  healthCheck: {
    enabled: false,
  },
};

module.exports = config;
