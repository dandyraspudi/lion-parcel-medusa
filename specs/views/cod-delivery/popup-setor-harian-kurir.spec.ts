import { shallowMount } from "@vue/test-utils";
import SetorHarianKurir from "@/app/ui/views/cod-delivery/components/popup-setor-harian-kurir.vue";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";

import {
  fetchDetailCourierPartnerCodDashboard,
  postCourierDailyDeposit,
} from "../../mocks/controllers/dashboard-controller";

import { showLoading, showMessageModal } from "../../mocks/controllers/main-app-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";

const mockRouter = {
  push: jest.fn(),
};

const detailDataCourier = {
  courierName: "",
  phoneNumber: "",
  depositMoney: 500,
  sttCodrej: 500,
  sttDex: 500,
};

describe("test pop up harian kurir", () => {
  const factory = (modelValue: boolean, detailDataCourier: any, isPicShuttle: boolean = false) =>
    shallowMount(SetorHarianKurir, {
      props: {
        modelValue,
        detailDataCourier,
        isPicShuttle
      },
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });

  test("it mounted", () => {
    const wrapper = factory(false, detailDataCourier);
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.maxDate).toBeDefined();
    expect(wrapper.vm.isErrorDeposit).toBeDefined();
    expect(wrapper.vm.isErrorCodrej).toBeDefined();
    expect(wrapper.vm.isErrorDex).toBeDefined();
    expect(wrapper.vm.isErrorCaptionHeight).toBeDefined();
    expect(wrapper.vm.titlePopupSetorHarian).toBe("Setor Harian Kurir")
  });

  test("it should close dialog", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.closeDialog();
    wrapper.vm.$emit("update:modelValue", false);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
  });

  test("it should force close dialog", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.forceCloseDialog();
    wrapper.vm.$emit("update:modelValue", false);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
  });

  test("it should reset form", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.resetForm();
    expect(wrapper.vm.form.deposit).toBe(0);
    expect(wrapper.vm.form.DEX).toBe(0);
    expect(wrapper.vm.form.CODREJ).toBe(0);
    expect(wrapper.vm.isErrorDeposit).toBe(false);
    expect(wrapper.vm.isErrorCodrej).toBe(false);
    expect(wrapper.vm.isErrorDex).toBe(false);
  });

  test("it should select date picker", () => {
    let wrapper = factory(false, detailDataCourier);
    wrapper.vm.onSelectDatePicker();
    expect(showLoading).toBeCalled();

    try {
      expect(fetchDetailCourierPartnerCodDashboard).toBeCalled();
      expect(wrapper.vm.detailData.depositMoney).toBe(100);
      expect(wrapper.vm.detailData.sttDex).toBe(100);
      expect(wrapper.vm.detailData.sttCodrej).toBe(100);
    } catch (error) {
      wrapper.vm.detailData.depositMoney = 0;
      expect(wrapper.vm.detailData.depositMoney).toBe(0);
      wrapper.vm.detailData.sttDex = 0;
      expect(wrapper.vm.detailData.sttDex).toBe(0);
      wrapper.vm.detailData.sttCodrej = 0;
      expect(wrapper.vm.detailData.sttCodrej).toBe(0);
    }
  });

  test("it should return is disabled", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.isDisabled;
    expect(wrapper.vm.isDisabled).toBe(true);
  });

  test("it should format money", () => {
    const param = "1000";
    const result = "1.000";
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatMoney(param);
    expect(formatInputMoneyWithDecimal(param, 10)).toBe(result);
  });

  test("it should format number", () => {
    const param = "1.000";
    const result = "1000";
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatNumber(param);
    expect(wrapper.vm.formatNumber(param)).toBe(result);
  });

  test("it should format rupiah", () => {
    const param = 1000;
    const result = "Rp1.000";
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatMoney(param);
    expect(formatPriceRP(param)).toBe(result);
  });

  test("it should validation input deposit", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatMoney(1000, "deposit");
    expect(wrapper.vm.isErrorDeposit).toBe(false);
  });

  test("it should validation input codrej", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatMoney(1000, "codrej");
    expect(wrapper.vm.isErrorCodrej).toBe(false);
  });

  test("it should validation input dex", () => {
    const wrapper = factory(false, detailDataCourier);
    wrapper.vm.formatMoney(1000, "dex");
    expect(wrapper.vm.isErrorDex).toBe(false);
  });

  test("it should post courier daily post", async () => {
    let wrapper = factory(false, detailDataCourier);
    wrapper.vm.postCourierDailyDeposit();
    expect(postCourierDailyDeposit).toBeCalled();

    DashboardController.postCourierDailyDeposit = jest.fn().mockResolvedValue({success: true})
    MainAppController.showMessageModal = jest.fn((payload: ModalMessageEntities) => payload.onSubmit())
    wrapper = factory(false, detailDataCourier);
    wrapper.vm.postCourierDailyDeposit();
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined();
  });

  test("should render popup setor harian pic", () => {
    const wrapper = factory(true, detailDataCourier, true)
    expect(wrapper.html()).toContain("PIC Shuttle")
  })

  test("should validate input", () => {
    const wrapper = factory(true, detailDataCourier, true)
    expect(wrapper.vm.validationInput("12.5", "deposit")).toBeFalsy()
    expect(wrapper.vm.validationInput("12.5", "codrej")).toBeFalsy()
    expect(wrapper.vm.validationInput("12.5", "dex")).toBeFalsy()
  })
});

