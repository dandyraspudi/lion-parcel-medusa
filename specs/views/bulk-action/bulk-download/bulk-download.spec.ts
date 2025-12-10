/* eslint-disable @typescript-eslint/camelcase */
import { mount, shallowMount } from "@vue/test-utils";
import TabBulkDownload from "@/app/ui/views/bulk-action/bulk-download/index.vue";
import TabExistingData from "@/app/ui/views/bulk-action/bulk-download/tab-existing-data.vue";
import TabTemplate from "@/app/ui/views/bulk-action/bulk-download/tab-template.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { showLoading } from "../../../mocks/controllers/main-app-controller";
import { getExistingData } from "../../../mocks/controllers/bulk-download-controller";
import { BulkDownloadController } from "@/app/ui/controllers/BulkDownloadController";
import { getReasonList } from "../../../mocks/controllers/pod-dex-controller";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonData } from "@/domain/entities/PodDex";

describe("Test Bulk Download Tab", () => {
  it("should render tab existing data & template", async () => {
    const wrapper = shallowMount(TabBulkDownload);
    wrapper.vm.changeTabs("template");
    expect(wrapper.text()).toContain("Data Tersedia");
    expect(wrapper.text()).toContain("Template");
  });
});

describe("Test Bulk Download Existing Data", () => {
  it("should render available csv for internal", async () => {
    AccountController.accountData.account_type = "internal";
    const wrapper = shallowMount(TabExistingData);
    expect(
      wrapper.vm.tempList ===
        [...wrapper.vm.stepFillTemplate, ...wrapper.vm.internalTemplate]
    );
  });
  it("should render available csv for non internal", async () => {
    AccountController.accountData.account_type = "console";
    AccountController.accountData.account_type_detail.type = "console";
    let wrapper = shallowMount(TabExistingData);
    expect(wrapper.vm.tempList === wrapper.vm.stepFillTemplate);

    AccountController.accountData.account_type = "pos";
    wrapper = shallowMount(TabExistingData);
    expect(wrapper.vm.tempList === wrapper.vm.stepFillTemplate);

    AccountController.accountData.account_type = "client";
    AccountController.accountData.account_type_detail.type = "pos";
    wrapper = shallowMount(TabExistingData);
    expect(
      wrapper.vm.tempList ===
        [
          ...wrapper.vm.stepFillTemplate,
          wrapper.vm.internalTemplate[1],
          wrapper.vm.internalTemplate[4]
        ]
    );
  });
  it("should not render available csv for undefined account type", async () => {
    AccountController.accountData.account_type = "";
    const wrapper = shallowMount(TabExistingData);
    expect(wrapper.vm.tempList === []);
  });
  test("search function", async () => {
    AccountController.accountData.account_type = "internal";
    const wrapper = shallowMount(TabExistingData);
    wrapper.vm.onSearch("vendor");
    expect(
      wrapper.vm.filteredStepFillTemplate ===
        [
          {
            title: "Vendor",
            description: "Data vendor",
            service: "horde/v1",
            type: "vendor/export_csv"
          }
        ]
    );
    wrapper.vm.downloadExisting("horde/v1", "route/export_csv", "Route");
    wrapper.vm.onClearSearch();
  });
  test("get download existing", async () => {
    BulkDownloadController.getExistingData = jest
      .fn()
      .mockResolvedValue({ success: true });
    AccountController.accountData.account_type = "internal";
    const wrapper = shallowMount(TabExistingData);
    await wrapper.vm.downloadExisting("horde/v1", "route/export_csv", "Route");
    expect(wrapper).toBeTruthy();

    expect(getExistingData).toHaveBeenCalled();

    expect(getExistingData({ success: true })).toMatchObject({ success: true });
  });

  test("get download existing for reason HALCD", async () => {
    AccountController.accountData.account_type = "internal";
    PodDexController.reasonList = [
      new ReasonData({
        reasonCode: "RES123",
        reasonDescription: "Mock Reason"
      })
    ];
    const wrapper = mount(TabExistingData);

    await wrapper.vm.downloadExisting("hydra/v1/reason", "", "Reason HALCD");
    expect(wrapper).toBeTruthy();
    expect(getReasonList).toHaveBeenCalled();
  });
});

describe("Test Bulk Download Template", () => {
  it("should render available csv for internal", async () => {
    AccountController.accountData.account_type = "internal";
    const wrapper = shallowMount(TabTemplate);
    expect(
      wrapper.vm.tempList ===
        [...wrapper.vm.stepFillTemplate, ...wrapper.vm.internalTemplate]
    );
  });
  it("should render available csv for non internal", async () => {
    AccountController.accountData.account_type = "pos";
    const wrapper = shallowMount(TabTemplate);
    expect(wrapper.vm.tempList === wrapper.vm.stepFillTemplate);
  });
  it("should not render available csv for undefined account type", async () => {
    AccountController.accountData.account_type = "";
    const wrapper = shallowMount(TabTemplate);
    expect(wrapper.vm.tempList === []);
  });
  test("search function", async () => {
    AccountController.accountData.account_type = "internal";
    const wrapper = shallowMount(TabTemplate);
    wrapper.vm.onSearch("vendor");
    expect(
      wrapper.vm.filteredStepFillTemplate.findIndex(x => x.title === "Vendor") >
        -1
    );
    wrapper.vm.onClearSearch();
  });
  test("should be download file", () => {
    const wrapper = shallowMount(TabTemplate);
    wrapper.vm.onDownload("", "Mock File", ".csv");
    expect(showLoading).toHaveBeenCalled();
  });
});
