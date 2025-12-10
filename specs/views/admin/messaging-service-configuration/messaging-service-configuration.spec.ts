import { mount } from "@vue/test-utils";
import ListMessagingServiceConfiguration from "@/app/ui/views/messaging-service-configuration/index.vue";
import DetailMessagingServiceConfiguration from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-detail/index.vue";
import FormMessagingServiceConfiguration from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/index.vue";
import {
  fetchDetailOnEdit,
  fetchMessageServiceList,
  getMessageServiceDetail,
  initMessageForm,
  setAdvancedFilterData,
  setFirstPage,
  initMessageServiceList
} from "../../../mocks/controllers/messaging-service-configuration-controller";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import { MessagingServiceConfigurationListData } from "@/domain/entities/MessagingServiceConfiguration";

describe("Test messaging service configuration list page", () => {
  test("If mounted / created then call fetch list", () => {
    mount(ListMessagingServiceConfiguration);
    expect(initMessageServiceList).toBeCalled();
  });
  test("Display Empty State Wording if data is empty during first fetch", () => {
    const wrapper = mount(ListMessagingServiceConfiguration);
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });
  test("Display Data if data is not empty", () => {
    MessagingServiceConfigurationController.messageServiceList.data = [
      new MessagingServiceConfigurationListData({
        msgConfStatus: "active"
      }),
      new MessagingServiceConfigurationListData({
        msgConfStatus: "expired"
      }),
      new MessagingServiceConfigurationListData({
        msgConfStatus: "pending"
      }),
      new MessagingServiceConfigurationListData({
        msgConfCreatedBy: "MOCKERY",
        msgConfStatus: "waiting"
      }),
      new MessagingServiceConfigurationListData({
        msgConfUpdatedBy: "MOCKERY",
        msgConfStatus: "inactive"
      })
    ];
    const wrapper = mount(ListMessagingServiceConfiguration);
    expect(wrapper.text()).toContain("ID Konfig.");
    expect(wrapper.text()).toContain("Tipe Pesan");
    expect(wrapper.text()).toContain("Status Berita");
    wrapper.vm.onClickRow(
      MessagingServiceConfigurationController.messageServiceList.data[0]
    );
    wrapper.vm.goToCreate();
  });
  test("advanced filter on list page", () => {
    const wrapper = mount(ListMessagingServiceConfiguration);
    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBe(true);
    wrapper.vm.advancedFilterData = {
      type: { name: "mock", value: "mock" },
      messagingEventStatus: { name: "mock", value: "mock" },
      messagingMessageStatus: { name: "mock", value: "mock" }
    };
    expect(setAdvancedFilterData).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(fetchMessageServiceList).toBeCalled();
    wrapper.vm.onResetAdvancedFilter();
    expect(setFirstPage).toBeCalled();
    expect(fetchMessageServiceList).toBeCalled();
  });
});

describe("Test messaging service configuration detail page", () => {
  test("call fetch detail if successfully mounted / created", () => {
    mount(DetailMessagingServiceConfiguration);
    expect(getMessageServiceDetail).toBeCalled();
  });
  test("status nearly expired", () => {
    MessagingServiceConfigurationController.messageServiceDetail = new MessagingServiceConfigurationListData(
      {
        msgConfStatus: "nearly expired",
        msgConfProduct: "REGPACK, BIGPACK"
      }
    );
    const wrapper = mount(DetailMessagingServiceConfiguration);
    expect(wrapper.vm.ableToEdit).toBe(false);
  });
  test("test status chips", () => {
    const wrapper = mount(DetailMessagingServiceConfiguration);
    expect(wrapper.vm.onChipStatus("active")).toContain("bg-green");
    expect(wrapper.vm.onChipStatus("waiting")).toContain("bg-gray");
    expect(wrapper.vm.onChipStatus("pending")).toContain("bg-gray");
    expect(wrapper.vm.onChipStatus("inactive")).toContain("bg-red");
    expect(wrapper.vm.onChipStatus("expired")).toContain("bg-red");
    expect(wrapper.vm.onChipStatus("nearly-expired")).toContain("bg-yellow");
  });
});

describe("Test messaging service configuration form page", () => {
  test("init form on create type form", () => {
    mount(FormMessagingServiceConfiguration);
    expect(initMessageForm).toBeCalled();
  });
  test("init form on edit type form", () => {
    const wrapper = mount(FormMessagingServiceConfiguration);
    wrapper.vm.$route.meta.formType = "edit";
    expect(initMessageForm).toBeCalled();
    expect(fetchDetailOnEdit).toBeCalled();
  });
  test("back function", () => {
    const wrapper = mount(FormMessagingServiceConfiguration);
    wrapper.vm.goBack();
    wrapper.vm.onLeavePage();
    wrapper.vm.onCloseSuccess();
    wrapper.vm.onSaveForm();
    wrapper.vm.showSuccessModal();
    wrapper.vm.onCallApiPatchMessagingService();
    expect(wrapper).toBeTruthy();
  });
});
