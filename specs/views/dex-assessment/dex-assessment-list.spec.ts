import DexAssessment from "@/app/ui/views/dex-assessment/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";

import { setNotificationTicket, getDexAssessmentList } from "../../mocks/controllers/dex-assesment-controller";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";

class Params {
  daPhotoProofAssessment = true;
  daReasonDexAssessment = true;
  daLocationDexAssessment = true;
  daSourceDexAssessment = true;
  roleType = "Agent DEX L1";
  daFinishedPartnerDate = "";
  constructor(fields?: Partial<Params>) {
    Object.assign(this, fields);
  }
}
describe("Test Dex Assessment List", () => {
  let wrapper: VueWrapper<any>;
  const factory = (param: Params) => mount(DexAssessment, {});
  beforeEach(() => {
    wrapper = factory(new Params());
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render on mounted", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isMoreData).toBeDefined();
    expect(wrapper.vm.isFirstLanding).toBeDefined();
    expect(wrapper.vm.isInfiniteScroll).toBeDefined();
  });

  it("should handle hide notification", () => {
    wrapper.vm.hideNotification();
    expect(setNotificationTicket).toBeCalled();
  });
  it("should handle infinity Scroll", () => {
    wrapper.vm.handleScroll();
    wrapper.vm.isBottomReached();
    DexAssessmentController.isMoreData = true;
    wrapper.vm.getNewData();
    expect(getDexAssessmentList).toBeCalled();
  });
});
