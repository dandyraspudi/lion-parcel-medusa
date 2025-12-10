import { mount, shallowMount } from "@vue/test-utils";
import DetailCheckTariff from "@/app/ui/views/shipment/rates-check/component/detail.vue";
import { TariffController } from "@/app/ui/controllers/TariffController";
import "../../../mocks/controllers/tariff-controller";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { TariffData } from "@/domain/entities/Tariff";

describe("Test Detail Check Tariff", () => {
  it("should show loading page", async () => {
    TariffController.isLoadingDetail = true;

    const wrapper = mount(DetailCheckTariff);

    expect(wrapper.html()).toContain(
      '<div class="relative w-5/12 h-screen flex flex-col justify-between bg-white">'
    );
  });

  it("should show title on page", async () => {
    TariffController.isLoadingDetail = false;

    const wrapper = shallowMount(DetailCheckTariff);

    expect(wrapper.text()).toContain("Detail Tarif");
  });

  it("should is show button is embargo", async () => {
    const wrapper = mount(DetailCheckTariff, {
      propsData: {
        isShowButton: true
      }
    });
    expect(wrapper.props("isShowButton")).toBeTruthy();
  });

  it("should return date formated", () => {
    const result = formatDateWithoutTime(String(new Date()))
    const wrapper = shallowMount(DetailCheckTariff);
    wrapper.vm.formatDateWithoutTime(String(new Date()));
    expect(wrapper.vm.formatDateWithoutTime(String(new Date()))).toBe(result);
  });

  it("should return quantifiers", async () => {
    TariffController.detailTariff = new TariffData({
      listDiscount: [{
        pdcId: 1,
        pdcName: "mock",
        pdcPromoDiscount: 10,
        pdcCategory: "tactical",
        pdcEndDate: "",
        pdcQuantifier: "total_tariff"
      }]
    });
    const wrapper = shallowMount(DetailCheckTariff);
    wrapper.vm.quantifiers("total_tariff")
    expect(wrapper.vm.quantifiers("total_tariff")).toBe(1);
  });
});
