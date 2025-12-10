/*
references:
https://newbedev.com/vue-cli-3-how-to-use-the-official-pwa-plugin-service-worker
https://www.npmjs.com/package/register-service-worker
*/
/* eslint-disable @typescript-eslint/no-var-requires */
const MomentLocalesPlugin = require("moment-locales-webpack-plugin");
const SpeedMeasurePlugin = require("speed-measure-webpack-plugin");
const Dotenv = require("dotenv-webpack");
const { sentryWebpackPlugin } = require("@sentry/webpack-plugin");
const ModuleFederationPlugin = require("@module-federation/webpack-4");
const smp = new SpeedMeasurePlugin();

module.exports = {
  transpileDependencies: ['zod'],
  // ...other vue-cli plugin options...
  configureWebpack: smp.wrap({
    plugins: [
      new MomentLocalesPlugin({
        localesToKeep: ["id"]
      }),
      new Dotenv(),
      sentryWebpackPlugin({
        authToken: process.env.SENTRY_AUTH_TOKEN,
        url: process.env.SENTRY_URL,
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        release: {
          name: process.env.SENTRY_RELEASE,
          deploy: {
            env: process.env.VUE_APP_ENVIRONMENTS
          }
        }
      })
    ]
  }),
  parallel: false,
  chainWebpack: chain => {
    // webpackConfig.plugins.delete("preload");
    // webpackConfig.plugins.delete("prefetch");
    chain.plugin("define").tap(definitions => {
      definitions[0]["__VUE_I18N_FULL_INSTALL__"] =
        process.env.NODE_ENV !== "production";
      return definitions;
    });
    if (process.env.VUE_APP_MODULE_FEDERATION === "true") {
      chain.optimization.splitChunks().clear();
      chain.plugin("moduleFederation").use(ModuleFederationPlugin, [
        {
          name: "medusa",
          filename: "remoteEntry.js",
          exposes: {
            "./main": "./src/main.ts"
          },
          shared: {
            vue: {
              singleton: true,
              requiredVersion: "3.0.11"
            },
            "vue-router": {
              singleton: true,
              requiredVersion: "4.0.10"
            }
          },
          dts: false
        }
      ]);
    }
  },
  pwa: {
    // configure the workbox plugin
    workboxPluginMode: "InjectManifest",
    workboxOptions: {
      // swSrc is required in InjectManifest mode.
      swSrc: "src/service-worker.js"
      // ...other Workbox options...
    }
  },
  productionSourceMap: process.env.VUE_APP_ENVIRONMENTS === "production",
  devServer: {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
      "Access-Control-Allow-Headers":
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    }
  },
  publicPath:
    process.env.VUE_APP_MODULE_FEDERATION === "true"
      ? process.env.VUE_APP_BACKCUP_SYSTEM
      : undefined
};
