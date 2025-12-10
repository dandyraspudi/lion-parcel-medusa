import { shallowMount, VueWrapper } from "@vue/test-utils";
import PopupRenewRates from "@/app/ui/views/sales/clients/client-management/component/popup-renew-rates.vue";
import { DetailClientForm } from "@/domain/entities/ClientManagement";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

describe("Test Client Management", () => {
  let wrapper: VueWrapper<any>;
  const factory = (
    isAdd: boolean,
    isManagement: boolean,
    isUpdateRates: boolean
  ) =>
    shallowMount(PopupRenewRates, {
      props: {
        isAdd: isAdd,
        isManagement: isManagement,
        isUpdateRates: isUpdateRates
      }
    });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render add renew rates successfully", () => {
    wrapper = factory(true, false, false);
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.ratesType).toBeDefined();
    expect(wrapper.vm.title).toBeDefined();
    expect(wrapper.vm.isAbleUpload).toBeDefined();
    expect(wrapper.vm.versionRates).toBeDefined();
    expect(wrapper.vm.detailClient).toBeDefined();
    expect(wrapper.vm.loadingVersionRates).toBeDefined();
    expect(wrapper.vm.minDateRenewalRateStart).toBeDefined();
    expect(wrapper.vm.minDateRenewalRateEnd).toBeDefined();
    expect(wrapper.vm.renewalRateStart).toBeDefined();
    expect(wrapper.vm.renewalRateEnd).toBeDefined();
    expect(wrapper.vm.invalidDate).toBeDefined();
    expect(wrapper.vm.resetSelectSearch).toBeDefined();
    expect(wrapper.vm.errorVersionBasic).toBeDefined();
    expect(wrapper.vm.isBasicRateBool).toBeDefined();
    expect(wrapper.vm.isMixRateBool).toBeDefined();
    expect(wrapper.vm.isCustomRateBool).toBeDefined();
    expect(wrapper.vm.startDate).toBeDefined();
    expect(wrapper.vm.endDate).toBeDefined();
    expect(wrapper.vm.detailDataClientRegistration).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.modelValue.rateActiveDate).toBe("");
  });
  it("should render popup on management successfully", () => {
    wrapper = factory(false, true, true);
    wrapper.vm.inputDateStart(new Date());
    wrapper.vm.inputDateEnd(new Date());
    expect(wrapper).toBeTruthy();
  });
  it("it should form valid is basic section", () => {
    wrapper = factory(true, false, false);
    wrapper.vm.isFormValid;
    wrapper.vm.modelValue.isCustomRate = "basic";
    wrapper.vm.modelValue.versionBasic = "basic";
    wrapper.vm.modelValue.discount = "20";
    wrapper.vm.error.discount = false;
    ClientManagementController.errorVersionBasic = false;
    wrapper.vm.modelValue.rateActiveDate = "";
    expect(wrapper.vm.isFormValid).toBeFalsy();
  });
  it("it should form valid is basic section", () => {
    wrapper = factory(true, false, false);
    wrapper.vm.isFormValid;
    wrapper.vm.modelValue.isCustomRate = "custom";
    wrapper.vm.modelValue.versionBasic = "custom";
    wrapper.vm.modelValue.rateActiveDate = "";
    expect(wrapper.vm.isFormValid).toBeFalsy();
  });

  it("it should form valid is mix section", () => {
    wrapper = factory(true, false, false);
    wrapper.vm.isFormValid;
    wrapper.vm.modelValue.isCustomRate = "mix";
    wrapper.vm.modelValue.versionBasic = "mix";
    wrapper.vm.modelValue.versionName = "mock";
    wrapper.vm.modelValue.archiveFile = "mock";
    wrapper.vm.modelValue.discount = "20";
    wrapper.vm.error.discount = false;
    ClientManagementController.errorVersionBasic = false;
    wrapper.vm.modelValue.rateActiveDate = "";
    expect(wrapper.vm.isFormValid).toBeFalsy();
  });

  it("it should submit update current rates", () => {
    wrapper = factory(true, false, false);
    wrapper.vm.submitUpdateCurrentRates();
    expect(ClientManagementController.updateCurrentRates).toBeCalled();
  })

  test("several function", () => {
    wrapper = factory(false, false, false);
    wrapper.vm.fetchVersionRates("");
    wrapper.vm.resetVersionRates();
    wrapper.vm.inputDateStart(new Date());
    wrapper.vm.inputDateEnd(new Date());
    const float = wrapper.vm.formatFloat("3.2");
    expect(float).toBe("3,2");
    wrapper.vm.validateDiscount("20");
    expect(wrapper.vm.error.discount).toBeFalsy();

    wrapper.vm.isCustomRate = "basic";
    expect(wrapper.vm.isCustomRate).toBe("basic");
    expect(wrapper.vm.isFormValid).toBeDefined();
    wrapper.vm.isCustomRate = "custom";
    expect(wrapper.vm.isCustomRate).toBe("custom");
    expect(wrapper.vm.isFormValid).toBeDefined();
    wrapper.vm.isCustomRate = "mix";
    expect(wrapper.vm.isCustomRate).toBe("mix");
    expect(wrapper.vm.isFormValid).toBeDefined();
  });
  test("function submit renew rates", async () => {
    wrapper = factory(true, false, false);
    await wrapper.vm.onSubmit();
    expect(wrapper.vm.submitRenewRates).toBeTruthy();
    await wrapper.vm.submitRenewRates();
    expect(wrapper.emitted().close).toBeTruthy();
    expect(wrapper.emitted().success).toBeTruthy();
  });
  test("function submit update current rates", async () => {
    wrapper = factory(false, false, true);
    await wrapper.vm.onSubmit();
    expect(wrapper.vm.submitUpdateCurrentRates).toBeTruthy();
    await wrapper.vm.submitUpdateCurrentRates();
    expect(wrapper.emitted().close).toBeTruthy();
    expect(wrapper.emitted().success).toBeTruthy();
  });
  test("function submit edit renew rates management", async () => {
    wrapper = factory(false, true, false);
    await wrapper.vm.onSubmit();
    expect(wrapper.vm.submitEditRenewRates).toBeTruthy();
    await wrapper.vm.submitUpdateCurrentRates();
    expect(wrapper.emitted().close).toBeTruthy();
    expect(wrapper.emitted().success).toBeTruthy();
  });
  test("function submit edit renew rates registration", async () => {
    wrapper = factory(false, false, false);
    await wrapper.vm.onSubmit();
    expect(wrapper.vm.submitEditRenewRates).toBeTruthy();
    await wrapper.vm.submitEditRenewRates();
    expect(wrapper.emitted().close).toBeTruthy();
    expect(wrapper.emitted().success).toBeTruthy();
  });
});
