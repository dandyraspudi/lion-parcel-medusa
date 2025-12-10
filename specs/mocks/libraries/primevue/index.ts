jest.mock("primevue/toast/Toast.vue", () => ({
  execute: jest.fn(),
  reset: jest.fn()
}));
