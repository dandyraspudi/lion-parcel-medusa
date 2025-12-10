const nodeModules = [
  "copy-text-to-clipboard",
  "@splidejs/vue-splide",
  "primevue/toast",
  "axios"
].join("|");
module.exports = {
  transform: {
    "^.+\\.tsx?$": "ts-jest",
    "^.+.vue$": "vue-jest",
    "^.+\\.js": "babel-jest",
    "^.+\\.(svg|png|jpg|jpeg|gif|wav|webp)$": "<rootDir>/fileTransformer.js"
  },
  transformIgnorePatterns: [`node_modules/(?!${nodeModules})`],
  testPathIgnorePatterns: [
    'specs/', // ignore legacy test
  ],
  moduleFileExtensions: ["ts", "js", "vue"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1"
  },
  setupFilesAfterEnv: ["<rootDir>/specs/jest.setup.ts"],
  collectCoverage: false,
  collectCoverageFrom: [
    "./src/app/infrastructures/misc/common-library/**",
    "./src/app/ui/components/**",
    "./src/app/ui/views/**",
    "./src/app/ui/layout/**",
    "./src/app/ui/modules/**"
  ],
  globals: {
    "ts-jest": {
      isolatedModules: true
    }
  }
};
