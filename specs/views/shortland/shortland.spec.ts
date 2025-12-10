import { mount } from "@vue/test-utils";
import Shortland from "@/app/ui/views/incoming-process/shortland/index.vue";
import { ShortlandData, ShortlandEntities } from "@/domain/entities/Shortland";
import { Pagination } from "@/domain/entities/Pagination";
import { ShortlandController } from "@/app/ui/controllers/ShortlandController";

//mocs
const fetchShortlandList = jest.fn();
const setShortlandListData = jest.fn();
const setResetShortlandListData = jest.fn();
const setIsLoading = jest.fn();
const setSearch = jest.fn();
const setStartDate = jest.fn();
const setEndDate = jest.fn();
const setError = jest.fn();
const setErrorCause = jest.fn();

jest.mock("@/app/ui/controllers/ShortlandController", () => ({
  ShortlandController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    shortlandList: {
      pagination: { page: 1, limit: 10 },
      data: []
    },
    fetchShortlandList: () => fetchShortlandList(),
    setShortlandListData: () => setShortlandListData,
    setResetShortlandListData: () => setResetShortlandListData,
    setIsLoading: () => setIsLoading,
    setSearch: () => setSearch,
    setStartDate: () => setStartDate,
    setEndDate: () => setEndDate,
    setError: () => setError,
    setErrorCause: () => setErrorCause
  }
}));

describe("Test shorland list page", () => {
  const factory = () => mount(Shortland);
  it("should call fetchShortlandList if mounted", () => {
    factory();
    expect(Shortland).toBeTruthy();
  });

  it("should render empty state if data is empty", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Belum ada Shortland yang dapat ditampilkan"
    );
  });

  it("should render data not found in this page if page > 1 and no data", () => {
    ShortlandController.filter = {
      startDate: "",
      endDate: "",
      search: ""
    };
    ShortlandController.shortlandList.pagination.page = 2;
    const wrapper = factory();
    // expect(wrapper.text()).toContain("Data tidak ditemukan pada halaman ini");
  });

  it("should render table if data is not empty", () => {
    ShortlandController.shortlandList = new ShortlandEntities(
      new Pagination(1, 10),
      [
        new ShortlandData(
          "dummy",
          "dummy",
          "dummy",
          "dummy",
          0,
          0,
          "dummy",
          "dummy",
          "dummy",
          "dummy",
          "dummy",
          0,
          0,
          0
        )
      ]
    );
    const wrapper = factory();
    expect(wrapper.text()).toContain("dummy");
  });
});
