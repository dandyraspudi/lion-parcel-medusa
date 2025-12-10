import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/performa-agent-tab/index.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

describe("Dex Assessment - Dashboard - DEX Assessment", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        stubs: {
          Title: true,
          "time-range-picker": true,
          "lp-button": true,
          SectionTotalCSDex: true,
          BarCharts: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();
  })

  it("download", async () => {
    // success
    DexAssessmentController.getDownload = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper = factory();

    await wrapper.vm.onDownload();

    // error
    DexAssessmentController.getDownload = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.onDownload();
  });
});
