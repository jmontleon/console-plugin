const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

window.SERVER_FLAGS = {
  basePath: '/',
  consolePlugins: [],
};
