const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["babel.config.js", "metro.config.js", "webpack.config.js", "dist/*"],
  },
]);
