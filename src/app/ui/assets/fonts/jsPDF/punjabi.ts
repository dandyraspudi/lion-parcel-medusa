import { JsPdfFont, loadFontsJsPdf } from "./module";

const fonts = [
  new JsPdfFont({
    path: `${process.env.VUE_APP_S3_AMAZON_AWS}/assets/fonts/Punjabi-Bold.js`,
    variableName: "punjabiBoldFont",
    filename: "NotoSansGurmukhi-Bold-bold.ttf"
  })
];

export const downloadFontsJsPdf = async () => await loadFontsJsPdf(fonts);
