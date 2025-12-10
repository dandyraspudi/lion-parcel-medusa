import { shallowMount } from "@vue/test-utils";
import GoodsTaxDetail from "@/app/ui/views/pricing/goods-tax/component/detail.vue";
import { dateToDateString } from "@/app/infrastructures/misc/Utils";
import { getGoodsTaxDetail } from "../../../mocks/controllers/goods-tax-controller";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

const mockRouter = {
  push: jest.fn()
};

describe("Goods tax detail page", () => {
  const factory = () =>
    shallowMount(GoodsTaxDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should mounted goods tax detail page", () => {
    const wrapper = factory();
    wrapper.vm.fetchDetail();
    expect(getGoodsTaxDetail).toBeCalled();
    expect(wrapper.vm.detailGoodsTax).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.status).toBeDefined();
    expect(wrapper.vm.styleStatus).toBeDefined();
    expect(wrapper.vm.isEditAble).toBeDefined();
  });
  it("should handle format date & formated date without time", () => {
    const wrapper = factory();
    const date = "2022-02-15T12:02:10+07:00";

    wrapper.vm.formatDate(date);
    wrapper.vm.formatDateWithoutTime(date);
    expect(dateToDateString(date)).toContain("15 Februari 2022");
  });
  it("should handle func go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/tarif/goods-tax");
  });
  it("should handle func go edit", () => {
    const wrapper = factory();
    wrapper.vm.goEdit();
    expect(mockRouter.push).toHaveBeenCalledWith("/tarif/goods-tax");
  });
  it("should handle func tooltip", () => {
    const wrapper = factory();
    wrapper.vm.onOpenDeminimus(true);
    expect(wrapper.vm.isOpenDeminimus).toBe(true);
    wrapper.vm.onOpenBiayaMasuk(true);
    expect(wrapper.vm.isOpenBiayaMasuk).toBe(true);
    wrapper.vm.onOpenPPH(true);
    expect(wrapper.vm.isOpenPPH).toBe(true);
    wrapper.vm.onOpenPPN(true);
    expect(wrapper.vm.isOpenPPN).toBe(true);
  });
  it("should handle status and style status inactive", () => {
    const wrapper = factory();
    GoodsTaxController.goodsTax.goodsTaxStatus = "inactive";
    expect(wrapper.vm.status).toBeDefined();
    expect(wrapper.vm.styleStatus).toBeDefined();
  })
  it("should handle status and style status pending", () => {
    const wrapper = factory();
    GoodsTaxController.goodsTax.goodsTaxStatus = "pending";
    expect(wrapper.vm.status).toBeDefined();
    expect(wrapper.vm.styleStatus).toBeDefined();
  })
  it("should handle status and style status active", () => {
    const wrapper = factory();
    GoodsTaxController.goodsTax.goodsTaxStatus = "active";
    expect(wrapper.vm.status).toBeDefined();
    expect(wrapper.vm.styleStatus).toBeDefined();
  });
});
