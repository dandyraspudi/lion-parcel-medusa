import DexAssessmentDetail from "@/app/ui/views/dex-assessment/component/detail.vue";
import DexAssessmentDetailContactInformation from "@/app/ui/views/dex-assessment/component/detail/contact-information.vue";
import DexAssessmentDetailDetailSttInformation from "@/app/ui/views/dex-assessment/component/detail/detail-stt-information.vue";
import DexAssessmentDetailDexInformation from "@/app/ui/views/dex-assessment/component/detail/dex-information.vue";
import DexAssessmentDetailDexTicketInformation from "@/app/ui/views/dex-assessment/component/detail/dex-ticket-information.vue";
import DexAssessmentDetailDisputePartnerInformation from "@/app/ui/views/dex-assessment/component/detail/dispute-partner-information.vue";
import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import { getDetailDexAssesmentL1 } from "../../mocks/controllers/dex-assesment-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Dex Assessment List", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    shallowMount(DexAssessmentDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render on mounted", async () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.roleType).toBeDefined();
    expect(wrapper.vm.isAgentDexL1).toBeDefined();
    expect(wrapper.vm.isAgentDexL2).toBeDefined();
    await wrapper.vm.fetchDetail();
    expect(getDetailDexAssesmentL1).toBeCalled();
  });
  it("should handle func go back", () => {
    expect(wrapper).toBeTruthy();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/dex-assessment`);
  });
  it("should handle function go to whatsapp", () => {
    const mockWindowOpen = jest.fn();
    window.open = mockWindowOpen;
    wrapper = mount(DexAssessmentDetailContactInformation);
    wrapper.vm.goToWhatsapp("08755656562");
    expect(mockWindowOpen).toBeCalled();
  });
  it("should handle format Date", () => {
    wrapper = mount(DexAssessmentDetailDetailSttInformation);

    expect(wrapper.vm.formatDate("2024-01-15T10:19:05+09:00")).toBe(
      "10:19 WIT"
    );
  });
  it("should handle dex information", () => {
    const mockWindowOpen = jest.fn();
    window.open = mockWindowOpen;
    wrapper = mount(DexAssessmentDetailDexInformation);
    wrapper.vm.actionModalPreview(true);
    expect(wrapper.vm.showPreviewImage).toBe(true);
    wrapper.vm.openLink("3219382103210");
    expect(mockWindowOpen).toBeCalled();
  });
  it("should handle dex ticket information", () => {
    wrapper = mount(DexAssessmentDetailDexTicketInformation);
    wrapper.vm.formatDate("");
    wrapper.vm.statusDisputePartner("accepted");
    wrapper.vm.statusDisputePartner("approved");
    wrapper.vm.statusDisputePartner("requested");
    wrapper.vm.statusDisputePartner("rejected");
    wrapper.vm.statusDisputePartner("");
  });
  it("should handle dispute partner information", () => {
    wrapper = mount(DexAssessmentDetailDisputePartnerInformation);
    wrapper.vm.actionModalPreview(true);
    expect(wrapper.vm.showPreviewImage).toBe(true);
  });
});
