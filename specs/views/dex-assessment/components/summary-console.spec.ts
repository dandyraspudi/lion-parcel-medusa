/* eslint-disable @typescript-eslint/camelcase */
import SummarySection from "@/app/ui/views/dex-assessment/component/summary-section-console.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import Rox from "rox-browser";

import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { FlagsPermissionDexAssessment } from "@/feature-flags/flags-permission-dex-assessment";
import { getDexAssessmentList } from "../../../mocks/controllers/dex-assesment-controller";
FlagsPermissionDexAssessment.permission_dex_assessment_customer_service_l1_enable = new Rox.Flag(
  true
);

const mockRouter = {
  push: jest.fn()
};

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

describe("Test summary Section Component Dex Assessment", () => {
  let wrapper: VueWrapper<any>;
  const factory = (param: Params) =>
    mount(SummarySection, {
      props: {
        data: new DexAssessmentData({
          daId: 1,
          daTicketNo: "SP-1",
          daSttId: 0,
          daSttNo: "MOCK",
          daProductType: "MOCK",
          daOriginId: "MOCK",
          daOriginName: "MOCK",
          daDestinationId: "MOCK",
          daDestinationName: "MOCK",
          daSttRecipientAddressType: "MOCK",
          daSttSla: "MOCK",
          daDeliveryProofPhoto: [],
          daDeliveryReasonCode: "MOCK",
          daDeliveryReasonCategory: "MOCK",
          daDeliveryReasonTitle: "MOCK",
          daDeliveryDexDate: "",
          daDeliveryDexAttempt: 0,
          daDeliveryGeolocationDex: "",
          daDeliveryAddressDex: "MOCK",
          daSourceDex: "MOCK",
          daPhotoProofAssessment: param.daPhotoProofAssessment,
          daReasonDexAssessment: param.daReasonDexAssessment,
          daLocationDexAssessment: param.daLocationDexAssessment,
          daSourceDexAssessment: param.daSourceDexAssessment,
          daFinishedPartnerDate: param.daFinishedPartnerDate
        }),
        roleType: param.roleType
      },
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  beforeEach(() => {
    wrapper = factory(new Params());
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should handle on summary click", () => {
    expect(wrapper.vm.isAgentDexL1).toBeDefined();
    expect(wrapper.vm.isAgentDexL2).toBeDefined();
    wrapper.vm.onClickSummary("accepted");
    expect(getDexAssessmentList).toBeCalled();
  });
});
