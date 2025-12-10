/* eslint-disable @typescript-eslint/camelcase */
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
});
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    disconnect: jest.fn(),
    takeRecords: jest.fn(),
    unobserve: jest.fn(),
    threshold: [],
    root: null,
    rootMargin: ""
  }))
});
Object.defineProperty(global, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    disconnect: jest.fn(),
    takeRecords: jest.fn(),
    unobserve: jest.fn(),
    threshold: [],
    root: null,
    rootMargin: ""
  }))
});

Object.defineProperty(window, "dataLayer", {
  writable: true,
  configurable: true,
  value: jest.fn().mockImplementation(() => ({
    push: jest.fn()
  }))
});

window.URL.createObjectURL = jest.fn();
window.open = jest.fn();
window.dataLayer.push = jest.fn();
window.dataLayer.reset = jest.fn();
window.google_tag_manager = [];
window.HTMLMediaElement.prototype.play = jest.fn();
window.HTMLMediaElement.prototype.remove = jest.fn();

module.exports = window;
