import { config } from "@vue/test-utils";
import moment from "moment";
import router from "@/app/ui/router";
import DOMPurify from "dompurify";
import { jsPDF } from "jspdf";

config.global.mocks = {
  $moment: moment,
  $route: {
    params: {
      id: 1
    },
    meta: {
      name: "",
      children: false,
      title: "MOCK"
    },
    query: {},
    matched: Array(2).fill({
      path: "/",
      meta: {
        name: "mock",
        parent: "mock",
        children: false
      },
      children: [
        {
          path: "/",
          meta: {
            name: "mock",
            parent: "mock",
            children: false
          }
        }
      ]
    }),
    path: "/"
  },
  $router: {
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    options: {
      routes: router.options.routes
    }
  },
  $primevue: jest.fn(),
  $i18n: jest.fn(),
  $t: jest.fn()
};
config.global.directives = {
  tooltip: jest.fn(),
  clickOutside: jest.fn(),
  "sanitize-html": jest.fn().mockImplementation((el, binding) => {
    el.innerHTML = DOMPurify.sanitize(binding.value);
  })
};

export const mockRouter = {
  push: jest.fn(),
  go: jest.fn(),
  back: jest.fn()
};

jest.mock("@splidejs/splide/dist/css/themes/splide-default.min.css", () => ({
  execute: jest.fn(),
  reset: jest.fn()
}));
jest.mock("vue-client-recaptcha", () => ({
  execute: jest.fn(),
  reset: jest.fn()
}));
jest.mock("vue2-datepicker/index.css", () => ({
  execute: jest.fn(),
  reset: jest.fn()
}));
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
jest.mock("lodash/capitalize", () => jest.fn(fn => fn));

// Mock the necessary dependencies
jest.mock("jspdf");
// Set up the mock functions and necessary variables
export const mockJsPDF = {
  // Mocked jsPDF instance
  addPage: jest.fn(),
  setProperties: jest.fn(),
  autoPrint: jest.fn(),
  output: jest.fn().mockReturnValue("mock-pdf-output"),
  addImage: jest.fn(),
  setFont: jest.fn(),
  setFontSize: jest.fn(),
  setTextColor: jest.fn(),
  text: jest.fn(),
  setDrawColor: jest.fn(),
  setFillColor: jest.fn(),
  roundedRect: jest.fn(),
  autoTable: jest.fn(),
  setLineWidth: jest.fn(),
  rect: jest.fn(),
  line: jest.fn(),
  setLineDash: jest.fn(),
  setPage: jest.fn(),
  getTextWidth: jest.fn(),
  getImageProperties: jest.fn().mockReturnValue(() => ({
    height: 10,
    width: 50
  })),
  splitTextToSize: jest.fn().mockReturnValue(["mock-text-1", "mock-text-2"]),
  internal: {
    pageSize: {
      width: 340,
      height: 210,
      getWidth: jest.fn(() => 340)
    },
    getCurrentPageInfo: jest.fn((number = 1) => ({
      pageNumber: number
    })),
    getNumberOfPages: jest.fn().mockReturnValue(1),
    getFontSize: jest.fn().mockReturnValue(2),
    getFont: jest.fn().mockReturnValue("mock")
  },
  lastAutoTable: {
    finalY: 200
  },
  deletePage: jest.fn(),
  getFontList: jest.fn().mockReturnValue(["mock"])
};
jsPDF.mockImplementation(() => mockJsPDF); // Mock jsPDF constructor
