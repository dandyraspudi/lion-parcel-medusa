import { shallowMount, VueWrapper } from "@vue/test-utils";
import BillingSection from "@/app/ui/views/sales/clients/component/billing-section.vue";
import TaxSection from "@/app/ui/views/sales/clients/component/tax-section.vue";

describe("Test Billing Section Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(BillingSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render billing section successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set isOpenBillingSchedule to true when call onOpenSelectBillingSchedule", () => {
    wrapper.vm.onOpenSelectBillingSchedule();
    expect(wrapper.vm.isOpenBillingSchedule).toBeTruthy();
  });

  test("should set isOpenBillingSchedule to false when call onCloseSelectBillingSchedule", () => {
    wrapper.vm.onCloseSelectBillingSchedule();
    expect(wrapper.vm.isOpenBillingSchedule).toBeFalsy();
  });

  test("should set billingSchedule value when call onSelectBillingSchedule", () => {
    const key = "Daily";
    const value = "daily";
    wrapper.vm.onSelectBillingSchedule(key, value);
    expect(wrapper.vm.form.billingSchedule).toBe(value);
  });

  test("should set isOpenRangeTimePayment to true when call onOpenSelectRangeTimePayment", () => {
    wrapper.vm.onOpenSelectRangeTimePayment();
    expect(wrapper.vm.isOpenRangeTimePayment).toBeTruthy();
  });

  test("should set isOpenRangeTimePayment to false when call onCloseSelectRangeTimePayment", () => {
    wrapper.vm.onCloseSelectRangeTimePayment();
    expect(wrapper.vm.isOpenRangeTimePayment).toBeFalsy();
  });

  test("should set timeRangePayment value when call onSelectRangeTimePayment", () => {
    const key = "40 Hari";
    const value = "40";
    wrapper.vm.onSelectRangeTimePayment(key, value);
    expect(wrapper.vm.form.timeRangePayment).toBe(value);
  });

  test("should set attachmentUrl when call onChangeAttachment", () => {
    wrapper.vm.onChangeAttachment();
    expect(wrapper.vm.form.attachmentUrl).toBe("");
  });

  test("should return correct formatNumber value", () => {
    expect(wrapper.vm.formatNumber("628230023332")).toBe("8230023332");
  });

  test("should set error contactWhatsApp value when call validateContactWhatsApp", () => {
    wrapper.vm.validateContactWhatsApp("628230023332");
    expect(wrapper.vm.error.contactWhatsApp).toBeFalsy();
  });

  test("should set error invalidDate value when call validateDateStartEnd", () => {
    wrapper.vm.validateDateStartEnd();
    expect(wrapper.vm.error.invalidDate).toBeFalsy();
  });

  test("should return correct errorEmail value", () => {
    expect(wrapper.vm.errorEmail).toBeUndefined();
  });
});

describe("Test Tax Section Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(TaxSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render tax section successfully", () => {
    expect(wrapper).toBeTruthy();
    wrapper.vm.validateTaxNumber("123456789")
    wrapper.vm.validateNIK("123456789")
  });

  test("should return correct formatted value", () => {
    expect(wrapper.vm.formatted("123456789")).toBe("12.345.6.7-8.9");
  });

  test("should set taxNumber value when call validateTaxNumber", () => {
    wrapper.vm.validateTaxNumber("123456789");
    expect(wrapper.vm.error.taxNumber).toBeTruthy();
  });

  test("should set NIKNumber value when call validateNIK", () => {
    wrapper.vm.validateNIK("123456789");
    expect(wrapper.vm.error.NIKNumber).toBeTruthy();
  });

  test("should return correct formatNumber value", () => {
    expect(wrapper.vm.formatNumber("123456789")).toBe("123456789");
  });
});
