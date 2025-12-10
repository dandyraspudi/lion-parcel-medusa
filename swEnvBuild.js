const envi = process.argv[2];
const pathenv = envi ? `.env.${envi}.example` : ".env";
require("dotenv").config({ path: pathenv }); // make sure you have '.env' file in pwd
const fs = require("fs");

fs.writeFileSync(
  "./dist/swenv.js",
  `
const process = {
  env: {
    FB_API_KEY: '${process.env.VUE_APP_FIREBASE_CONFIG_API_KEY}',
    FB_AUTHDOMAIN: '${process.env.VUE_APP_FIREBASE_CONFIG_AUTH_DOMAIN}',
    FB_PROJECTID: '${process.env.VUE_APP_FIREBASE_CONFIG_PROJECT_ID}',
    FB_STORAGEBUCKET: '${process.env.VUE_APP_FIREBASE_CONFIG_STORAGE_BUCKET}',
    FB_MESSAGINGSENDERID: '${process.env.VUE_APP_FIREBASE_CONFIG_MESSAGE_SENDER_ID}',
    FB_APPID: '${process.env.VUE_APP_FIREBASE_CONFIG_APP_ID}',
    FB_MEASUREMENTID: '${process.env.VUE_APP_FIREBASE_CONFIG_MEASUREMENT_ID}',
  }
}
`
);
