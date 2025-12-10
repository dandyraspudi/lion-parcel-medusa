import { mount } from "@vue/test-utils";
import Compare from "@/app/ui/views/shipment/rates-check/component/compare.vue";
import Modal from "@/app/ui/components/modal/index.vue";
import LPButton from "@/app/ui/components/lp-button/index.vue";
import { downloadTariff } from "../../../mocks/controllers/tariff-controller";

describe("Test Check Tariff Compare", () => {
  const factory = (isShow = true, hiddenProduct: true) =>
    mount(Compare, {
      props: {
        isShow: isShow,
        hiddenProduct: hiddenProduct
      }
    });

  it("should render compare", () => {
    const wrapper = factory(true, true);

    expect(wrapper.text()).toContain(
      "Rates"
    );
  });

  it("should download", () => {
    const wrapper = factory(true, true);
    wrapper.vm.goDownload();

    expect(downloadTariff).toBeCalled();
  });

  it("should trigger onClose modal", async () => {
    const wrapper = factory(true, true);
    await wrapper.find("[alt='x']").trigger("click");

    expect(wrapper.vm.isTerminated).toBeTruthy();
    expect(wrapper.emitted()["updated:isShow"]).toBeFalsy();
  });

  it("shoule trigger outCancel when click x icon", async () => {
    const wrapper = factory(false, true);
    await wrapper
      .findComponent(Modal)
      .findAllComponents(LPButton)[0]
      .trigger("click");
    wrapper.vm.outCancel();

    expect(wrapper.vm.isTerminated).toBeFalsy();
  });

  it("should trigger outBack", async () => {
    const wrapper = factory(false, true);
    await wrapper
      .findComponent(Modal)
      .findAllComponents(LPButton)[1]
      .trigger("click");
    wrapper.vm.outBack();

    expect(wrapper.vm.isTerminated).toBeFalsy();
  });

  it("should open product select", () => {
    const wrapper = factory(true, true);

    wrapper.vm.onOpenProductSelect(true);

    expect(wrapper.vm.productSelect).toBeTruthy();
  });

  it("should select product", () => {
    const wrapper = factory(true, true);

    wrapper.vm.onSelectProduct("BIGPACK");

    expect(wrapper.vm.productName).toBe("BIGPACK");
    expect(wrapper.vm.filterData.productName).toBe("BIGPACK");
    expect(wrapper.vm.productSelect).toBeFalsy();
  });

  it("should select commodity", () => {
    const wrapper = factory(true, true);

    wrapper.vm.onChangeCommodity({
      // eslint-disable-next-line @typescript-eslint/camelcase
      commodity_id: 537
    });
  });

  it("should open product w/o onepack", () => {
    const wrapper = factory(true, true);
    wrapper.vm.productListData
    expect(wrapper.vm.productListData.length).toBeGreaterThan(1)
  });
});
