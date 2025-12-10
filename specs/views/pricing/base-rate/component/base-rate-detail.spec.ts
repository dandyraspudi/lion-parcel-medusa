import { shallowMount, VueWrapper } from "@vue/test-utils";
import DetailBaseRate from "@/app/ui/views/pricing/base-rate/component/detail.vue";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";

const mockRouter = {
  push: jest.fn()
};

describe("Test Base Rate Detail Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(DetailBaseRate, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render base rate detail successfully", () => {
    BaseRateController.ratesDetail.rateVersiondUpdatedHistory = [
      {
        id: "1",
        action: "action",
        accountName: "name",
        versionName: "version",
        createdAt: "2023-02-27T16:24:02.881Z"
      }
    ];
    expect(wrapper).toBeTruthy();
  });

  test("should return correct updateHistoryList value when data is not empty", () => {
    const updatedHistoryList = [
      {
        id: "1",
        action: "action",
        accountName: "name",
        versionName: "version",
        createdAt: "2023-02-27T16:24:02.881Z"
      }
    ];
    expect(JSON.stringify(wrapper.vm.updateHistoryList)).toBe(JSON.stringify(updatedHistoryList));
  });

  test("should return correct styleStatusBaseRates value", () => {
    const styleStatusBaseRates = "bg-green-lp-300 text-green-lp-200";
    expect(wrapper.vm.styleStatusBaseRates).toBe(styleStatusBaseRates);
  });

  test("should go back to base rate when call goBack", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith('/tarif/base-rate');
  });

  test("should go to edit page when call goEdit", () => {
    wrapper.vm.goEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/base-rate/1/edit`
    );
  });

  test("should return correct formatPeriode value", () => {
    const start = "2023-02-27T16:24:02.881Z";
    const end = "2023-03-27T16:24:02.881Z";
    expect(wrapper.vm.formatPeriode(start, end)).toBe("27 Februari 2023 - 27 Maret 2023");
  });
  
  test("should return correct wording currency value", () => {
    expect(wrapper.vm.convertWordingCurrency('MYR')).toStrictEqual("RM (Malaysia)");
    expect(wrapper.vm.convertWordingCurrency('IDR')).toStrictEqual("Rp (Indonesia)");
    expect(wrapper.vm.convertWordingCurrency('SGD')).toStrictEqual("-");
    
  });
});
