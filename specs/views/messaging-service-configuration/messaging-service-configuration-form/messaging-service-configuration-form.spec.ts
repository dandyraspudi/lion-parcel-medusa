import { mount } from "@vue/test-utils";
import MessagingServiceConfigurationForm from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/index.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import { showMessageModal, closeMessageModal } from "../../../mocks/controllers/main-app-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Messaging Service Configuration Form", () => {
  const factory = () => mount(MessagingServiceConfigurationForm, {
    global: {
      stubs: {
        DetailLayout
      },
      mocks: {
        $router: mockRouter
      }
    }
  });

  test("should render messaging service configuration form successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call showMessageModal when call onSaveForm", () => {
    MessagingServiceConfigurationController.messageServiceForm = {
      configId: "id",
      messageTitle: "LIONPARCEL",
      messageType: "sms_premium",
      eventStatus: "status",
      packageType: "type",
      target: ["target"],
      appliedTo: ["pos"],
      product: ["product"],
      originCities: ["CGK"],
      originCitiesExclude: ["JOG"],
      posPartners: ["pospartner"],
      posPartnersExclude: ["pos"],
      clientBranches: ["clientbranches"],
      clientBranchesExclude: ["client"],
      startDate: new Date(new Date().setDate(new Date().getDate() + 1)),
      endDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      messageDetail: "message example",
      templateName: "name template",
    };
    const wrapper = factory();
    wrapper.vm.onSaveForm();
    expect(showMessageModal).toHaveBeenCalled();
  });
  
  test("should call closeMessageModal when call onCallApiCreateMessagingService", async () => {
    MessagingServiceConfigurationController.messageServiceForm = {
      configId: "id",
      messageTitle: "LIONPARCEL",
      messageType: "sms_premium",
      eventStatus: "status",
      packageType: "type",
      target: ["target"],
      appliedTo: ["pos"],
      product: ["product"],
      originCities: ["CGK"],
      originCitiesExclude: ["JOG"],
      posPartners: ["pospartner"],
      posPartnersExclude: ["pos"],
      clientBranches: ["clientbranches"],
      clientBranchesExclude: ["client"],
      startDate: new Date(new Date().setDate(new Date().getDate() + 1)),
      endDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      messageDetail: "message example",
      templateName: "name template",
    };
    const wrapper = factory();
    await wrapper.vm.onCallApiCreateMessagingService();
    expect(closeMessageModal).toHaveBeenCalled();
  });

  test("should open page confirmation when route left and not answerLeavingPage", async () => {
    const wrapper = factory();
    await wrapper.findAll("input")[15].trigger("input");
    MessagingServiceConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );
    expect(wrapper.vm.leavePageConfirmation).toBeTruthy();
  });

  test("should leave page", () => {
    const wrapper = factory();
    wrapper.findComponent(DetailLayout).vm.$emit("leave-page");
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    MessagingServiceConfigurationForm.beforeRouteLeave.call(
      wrapper.vm,
      "to",
      "from",
      jest.fn()
    );
  });
  
  test("should return correct isPosFormValid value", () => {
    const wrapper = factory();
    expect(wrapper.vm.isPosFormValid).toBeTruthy();
  });
  
  test("should return correct isClientFormValid value", () => {
    const wrapper = factory();
    expect(wrapper.vm.isClientFormValid).toBeTruthy();
  });
});
