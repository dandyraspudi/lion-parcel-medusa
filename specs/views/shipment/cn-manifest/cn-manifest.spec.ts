import { mount } from "@vue/test-utils";
import CnManifest from "@/app/ui/views/shipment/cn-manifest/index.vue";
import { CnManifestController } from "@/app/ui/controllers/CnManifestController";
import { CnManifestData } from "@/domain/entities/CnManifest";

const initCnManifestFilter = jest.fn();
const initCnManifests = jest.fn();
const exportManifestsToCsv = jest.fn();
jest.mock("@/app/ui/controllers/CnManifestController", () => ({
  CnManifestController: {
    initCnManifestFilter: () => initCnManifestFilter(),
    initCnManifests: () => initCnManifests(),
    exportManifestsToCsv: () => exportManifestsToCsv(),
    fetchListClientPartnerOptions: jest.fn(),
    fetchListDestinationCityOptions: jest.fn(),
    cnManifestFilter: {
      sttListingType: "booking_date",
      userType: "console",
      clientPartner: "",
      destinationCity: "",
      startDate: "",
      endDate: "",
      sttNumbers: []
    },
    isError: false,
    isErrorDownload: false,
    errorCause: "",
    firstRequest: true,
    cnManifests: {
      data: []
    },
    clientPartnerOptions: [],
    destinationCityOptions: [],
    setCnManifestFilter: jest.fn(),
    sttNumbersOptions: [],
    fetchListSttNumbersOptions: jest.fn()
  }
}));

describe("Test CN Manifest", () => {
  const factory = () => mount(CnManifest);
  describe("Positive case", () => {
    it("should render empty state if no filter and data is empty", async () => {
      const wrapper = factory();
    });
    it("should render data is not empty", async () => {
      CnManifestController.cnManifests.data = [new CnManifestData({})];
      const wrapper = factory();
      expect(wrapper.text()).toContain("No. STT");
    });
    it("should show filter by date fields if filter type is booking_date", async () => {
      CnManifestController.cnManifestFilter.sttListingType = "booking_date";
      const wrapper = factory();
      const buttonShowFilter = wrapper.findAll("button")[0];
      await buttonShowFilter.trigger("click");
    });
    it("should show filter by stt fields if filter type is stt_list", async () => {
      CnManifestController.cnManifestFilter.sttListingType = "stt_list";
      const wrapper = factory();
      const buttonShowFilter = wrapper.findAll("button")[0];
      await buttonShowFilter.trigger("click");
      expect(wrapper.text()).toContain("No. STT");
      // expect(wrapper.text()).toContain("Ketik atau pilih No. STT");
    });
    it("should render filter enabled search and export button if filter fields is valid", async () => {
      CnManifestController.cnManifestFilter = {
        sttListingType: "booking_date",
        userType: "console",
        clientPartner: "dummy",
        destinationCity: "dummy",
        startDate: new Date(),
        endDate: new Date(),
        sttNumbers: []
      };
      const wrapper = factory();
      const buttonShowFilter = wrapper.findAll("button")[0];
      await buttonShowFilter.trigger("click");
      const buttonSearchEnabled = wrapper.find(".bg-red-lp-300");
      expect(buttonSearchEnabled.exists()).toBe(true);
      expect(buttonSearchEnabled.text()).toContain("Search");
    });
  });
  describe("Negative case", () => {
    it("should render error message if offline", () => {
      CnManifestController.isError = true;
      CnManifestController.errorCause = "internet";
      const wrapper = factory();
      // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
    });
    it("should render error message if server error", () => {
      CnManifestController.isError = true;
      CnManifestController.errorCause = "server";
      const wrapper = factory();
      expect(wrapper.text()).toContain("Oops, System Error");
    });
  });
});
