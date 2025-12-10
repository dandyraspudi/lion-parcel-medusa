import { shallowMount, VueWrapper } from "@vue/test-utils";
import MessagingServiceConfigurationFormMessageInformationSection2 from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/messaging-service-configuration-form-message-information-section-2.vue";
import MessagingServiceConfigurationFormMessageInformationSection from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/messaging-service-configuration-form-message-information-section.vue";
import { getCityList } from "../../mocks/controllers/location-controller";
import { fetchPartnerApi } from "../../mocks/controllers/partner-controller";
import { fetchClientManagementApi } from "../../mocks/controllers/client-management-controller";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";

const mockRouter = {
  push: jest.fn()
};

describe("Test Messaging Service Configuration Form Message Information Section 2", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MessagingServiceConfigurationFormMessageInformationSection2, {
      global: {
        mocks: {
          $router: mockRouter,
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render messaging service configuration form message detail section 2 successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should call getCityList when call fetchCity", () => {
    wrapper.vm.fetchCity();
    expect(getCityList).toHaveBeenCalled();
  });
  
  test("should call getCityList when call filterCity", () => {
    wrapper.vm.filterCity("city");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should set form originCitiesExclude when call onChangeOriginCity", () => {
    wrapper.vm.onChangeOriginCity();
    expect(JSON.stringify(wrapper.vm.form.originCitiesExclude)).toBe(JSON.stringify([]));
  });
  
  test("should return correct isChooseAllPOS value", () => {
    expect(wrapper.vm.isChooseAllPOS).toBeFalsy();
  });
  
  test("should call fetchPartnerApi when call fetchPOS", async () => {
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
    await wrapper.vm.fetchPOS();
    expect(fetchPartnerApi).toHaveBeenCalled();
  });
  
  test("should call fetchPartnerApi when call filterPOS", async () => {
    await wrapper.vm.filterPOS();
    expect(fetchPartnerApi).toHaveBeenCalled();
  });

  test("should return correct posOptions value", () => {
    expect(JSON.stringify(wrapper.vm.posOptions)).toBe(JSON.stringify([]));
  });
  
  test("should return correct posExcludeOptions value", () => {
    const listPost = [
      {
        name: "All POS",
        value: "All"
      }
    ];
    wrapper.vm.listPOS = listPost;
    expect(JSON.stringify(wrapper.vm.posExcludeOptions)).toBe(JSON.stringify([{name: "All POS"}]));
  });
  
  test("should set posPartnersExclude when call onChangePOS", () => {
    wrapper.vm.onChangePOS();
    expect(JSON.stringify(wrapper.vm.form.posPartnersExclude)).toBe(JSON.stringify([]));
  });
  
  test("should return correct isChooseAllClientBranches value", () => {
    expect(wrapper.vm.isChooseAllClientBranches).toBeFalsy();
  });
  
  test("should return correct clientBranchesExcludeOptions value", () => {
    expect(JSON.stringify(wrapper.vm.clientBranchesExcludeOptions)).toBe(JSON.stringify([]));
  });

  test("should return correct clientBranchesOptions value", () => {
    expect(JSON.stringify(wrapper.vm.clientBranchesOptions)).toBe(JSON.stringify([]));
  });

  test("should call fetchClientManagementApi when call fetchClientBranches", async () => {
    await wrapper.vm.fetchClientBranches();
    expect(fetchClientManagementApi).toHaveBeenCalled();
  });
  
  test("should call fetchClientManagementApi when call filterClientBranches", () => {
    wrapper.vm.filterClientBranches();
    expect(fetchClientManagementApi).toHaveBeenCalled();
  });

  test("should set clientBranchesExclude when call onChangeClientBranch", () => {
    wrapper.vm.onChangeClientBranch();
    expect(JSON.stringify(wrapper.vm.form.clientBranchesExclude)).toBe(JSON.stringify([]));
  });
});

describe("Test Messaging Service Configuration Form Message Information Section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MessagingServiceConfigurationFormMessageInformationSection, {
      global: {
        mocks: {
          $router: mockRouter,
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render messaging service configuration form message information section successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct showSelectPOS value", () => {
    expect(wrapper.vm.showSelectPOS).toBeTruthy();
  });

  test("should return correct showSelectClientBranch value", () => {
    expect(wrapper.vm.showSelectClientBranch).toBeFalsy();
  });

  test("should set clientBranches and clientBranchesExclude value when call onCheckSTTCreatedFor", () => {
    wrapper.vm.onCheckSTTCreatedFor("pos");
    expect(JSON.stringify(wrapper.vm.form.clientBranches)).toBe(JSON.stringify([]));
    expect(JSON.stringify(wrapper.vm.form.clientBranchesExclude)).toBe(JSON.stringify([]));
  });

  test("should set packageType value when call onChangeEventStatus", () => {
    wrapper.vm.onChangeEventStatus("CODREJ");
    expect(wrapper.vm.form.packageType).toBe("cod");
  });
  
  test("should set templateName value when call onChangeEventMessageType", () => {
    wrapper.vm.onChangeEventMessageType("wa");
    expect(wrapper.vm.form.templateName).toBe("");
  });
});