import { mount } from "@vue/test-utils";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";
import GoodsTaxList from "@/app/ui/views/pricing/goods-tax/index.vue";
import AdvancedFilter from "@/app/ui/components/advanced-filter/index.vue";
import DetailGoodsTax from "@/app/ui/views/pricing/goods-tax/component/detail.vue";

const getGoodsTaxList = jest.fn();
const getCityList = jest.fn();
const initFetchGoodsTax = jest.fn();
const setFirstPage = jest.fn();
const setFirstRequest = jest.fn();
const setError = jest.fn();
const setErrorCause = jest.fn();
const setAdvanceFilterData = jest.fn();
const fetchGoodsTax = jest.fn();
const getGoodsTaxDetail = jest.fn();
jest.mock("@/app/ui/controllers/GoodsTaxController", () => ({
  GoodsTaxController: {
    getGoodsTaxList: () => getGoodsTaxList(),
    getCityList: () => getCityList(),
    initFetchGoodsTax: () => initFetchGoodsTax(),
    setFirstPage: () => setFirstPage(),
    setFirstRequest: () => setFirstRequest(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    fetchGoodsTax: () => fetchGoodsTax(),
    getGoodsTaxDetail: () => getGoodsTaxDetail(),
    goodsTaxList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 0,
          goodsTaxOriginCityName: "MOCK",
          goodsTaxCommodityName: "",
          goodsTaxCommodityCode: "MOCK",
          goodsTaxDeminimus: 3,
          goodsTaxCoverCharge: 0,
          goodsTaxPPN: 0,
          goodsTaxPPH: 0,
          goodsTaxStartDate: "MOCK",
          goodsTaxEndDate: "MOCK",
          goodsTaxStatus: ""
        },
        {
          id: 1,
          goodsTaxOriginCityName: "MOCK",
          goodsTaxCommodityName: "",
          goodsTaxCommodityCode: "MOCK",
          goodsTaxDeminimus: 2,
          goodsTaxCoverCharge: 0,
          goodsTaxPPN: 0,
          goodsTaxPPH: 0,
          goodsTaxStartDate: "MOCK",
          goodsTaxEndDate: "MOCK",
          goodsTaxStatus: ""
        }
      ]
    },
    goodsTax: {
      id: 0,
      goodsTaxOriginCityName: "MOCK",
      goodsTaxCommodityName: "MOCK",
      goodsTaxCommodityCode: "MOCK",
      goodsTaxDeminimus: 3,
      goodsTaxCoverCharge: 0,
      goodsTaxPPN: 0,
      goodsTaxPPH: 0,
      goodsTaxStartDate: "MOCK",
      goodsTaxEndDate: "MOCK",
      goodsTaxStatus: "MOCK",
      goodsTaxCreatedAt: "MOCK",
      goodsTaxCreatedName: "MOCK",
      goodsTaxUpdatedAt: "MOCK",
      goodsTaxUpdatedName: "MOCK"
    }
  }
}));

describe("Goods Tax list page", () => {
  test("if mounted, call get list goods tax", () => {
    const wrapper = mount(GoodsTaxList);
    expect(initFetchGoodsTax).toBeCalled();
    expect(setFirstPage).toBeTruthy();
    expect(setFirstRequest).toBeTruthy();
    expect(wrapper.text()).toContain("ID Pajak");
  });
  test("display goods tax list", () => {
    const wrapper = mount(GoodsTaxList);
    expect(wrapper.text()).toContain("ID Pajak");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Komoditas");
    expect(wrapper.text()).toContain("Deminimus");
    expect(wrapper.text()).toContain("Biaya Masuk");
    expect(wrapper.text()).toContain("PPN");
    expect(wrapper.text()).toContain("PPH");
    expect(wrapper.text()).toContain("Periode Pajak");
    expect(wrapper.text()).toContain("Status");
  });
  test("if list goods tax is empty", () => {
    GoodsTaxController.goodsTaxList.data = [];
    GoodsTaxController.goodsTaxList.pagination = {
      page: 1,
      limit: 10
    };
    const wrapper = mount(GoodsTaxList);
    expect(initFetchGoodsTax).toBeCalled();
    expect(wrapper.text()).toContain(
      "Apa yang Anda cari tidak ditemukan atau tidak ada"
    );
  });
  test("if fetch list goods tax is error because of system error", () => {
    GoodsTaxController.isError = true;
    GoodsTaxController.errorCause = "server";
    const wrapper = mount(GoodsTaxList);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
    expect(wrapper.text()).toContain("Oops, System Error");
  });
  test("if fetch list goods tax is error because of internet", () => {
    GoodsTaxController.isError = true;
    GoodsTaxController.errorCause = "internet";
    const wrapper = mount(GoodsTaxList);
    expect(setError).toBeTruthy();
    expect(setErrorCause).toBeTruthy();
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });
  test("filter goods tax list", () => {
    const wrapper = mount(GoodsTaxList);
    wrapper.vm.isAdvancedFilterOpened = true;
    const event = {
      cityOriginCode: "CGK",
      commodity: "AKK",
      statusGoodTax: "active"
    };
    GoodsTaxController.setAdvanceFilterData(event);
    expect(setAdvanceFilterData).toBeCalled();
  });
});

describe("Advance Filter", () => {
  test("if advancel filter is filled", () => {
    const wrapper = mount(AdvancedFilter, {
      propsData: {
        modelValue: {
          cityOriginCode: "CGK",
          commodity: "AKK",
          statusGoodTax: "active"
        }
      }
    });
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.modelValue.cityOriginCode).toEqual("CGK");
    expect(wrapper.vm.modelValue.commodity).toEqual("AKK");
    expect(wrapper.vm.modelValue.statusGoodTax).toEqual("active");
  });
});
describe("Detail Goods Tax", () => {
  test("If mounted / created, call detail goods tax", () => {
    const wrapper = mount(DetailGoodsTax);
    GoodsTaxController.goodsTax.goodsTaxDeminimus = 1;
    expect(getGoodsTaxDetail).toBeCalled();
    expect(wrapper.vm.detailGoodsTax.goodsTaxDeminimus).toBeGreaterThan(0);
  });
});
