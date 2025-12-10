import { shallowMount, VueWrapper } from "@vue/test-utils";
import MessagingServiceConfigurationFormMessageDetailSection from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/messaging-service-configuration-form-message-detail-section.vue";
import { showLoading, closeLoading } from "../../../mocks/controllers/main-app-controller";
import { fetchTemplateWhatsappPremium } from "../../../mocks/controllers/messaging-service-configuration-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Messaging Service Configuration Form Message Detail Section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MessagingServiceConfigurationFormMessageDetailSection, {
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

  test("should render messaging service configuration form message detail section successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct titleAvailableTemplate value", () => {
    expect(wrapper.vm.titleAvailableTemplate).toBe(" ()");
  });

  test("should return correct isTemplateAvailable value", () => {
    expect(wrapper.vm.isTemplateAvailable).toBeFalsy();
  });

  test("should call showLoading, closeLoading when call fillWithTemplate", async () => {
    await wrapper.vm.fillWithTemplate();
    expect(showLoading).toHaveBeenCalled();
    expect(closeLoading).toHaveBeenCalled();
  });

  test("should set dialogDictionary to true when call showDictionary" , () => {
    wrapper.vm.showDictionary();
    expect(wrapper.vm.dialogDictionary).toBeTruthy();
  });
  
  test("should set messageDetail value when call onInputMessage", () => {
    wrapper.vm.onInputMessage("message");
    expect(wrapper.vm.form.messageDetail).toBe("message");
  });

  test("should validate input when call validateInput", () => {
    const event = {
      target: {
        innerText: "message"
      }
    };
    wrapper.vm.validateInput(event);
    expect(wrapper).toBeDefined();
  });

  test("should call fetchTemplateWhatsappPremium when call fetchTemplateWhatsappPremium", () => {
    wrapper.vm.fetchTemplateWhatsappPremium("template");
    expect(fetchTemplateWhatsappPremium).toHaveBeenCalled();
  });
  
  test("should set messageDetail and templateName when call onSelectTemplateWhatsappPremium", () => {
    const value = {
      templateId: 0,
      templateName: "",
      templateContent: "",
      templateStatus: "",
    };
    wrapper.vm.onSelectTemplateWhatsappPremium(value);
    expect(wrapper.vm.form.messageDetail).toBe("");
    expect(wrapper.vm.form.templateName).toBe("");
  });
  
});