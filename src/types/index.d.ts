export {};

declare global {
  interface Window {
    dataLayer: any;
    google_tag_manager: any;
  }

  interface Navigator {
    msSaveBlob?: (blob: any, defaultName?: string) => boolean;
  }
}
