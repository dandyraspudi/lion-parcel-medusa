/* eslint-disable @typescript-eslint/camelcase */
import FilterSection from "@/app/ui/views/dex-assessment/component/filter-section.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import Rox from "rox-browser";

import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { FlagsPermissionDexAssessment } from "@/feature-flags/flags-permission-dex-assessment";
import {
  fetchData,
  assignDexAssessment,
  setEndDate,
  setStartDate
} from "../../../mocks/controllers/dex-assesment-controller";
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

describe("Test filter Section Component Dex Assessment", () => {
  let wrapper: VueWrapper<any>;
  const factory = (param: Params) =>
    mount(FilterSection, {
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
  it("should handle on checkbox click", async () => {
    wrapper.vm.isRTS = true;
    await wrapper.vm.onCheckRTS();

    wrapper.vm.isDispute = true;
    await wrapper.vm.onCheckbox();

    wrapper.vm.isL1 = true;
    await wrapper.vm.onCheckbox();

    wrapper.vm.isDEL = true;
    await wrapper.vm.onCheckbox();

    expect(fetchData).toBeCalled();
  });
  it("should handle on select reason type", () => {
    wrapper.vm.onSelectReasonType([{ value: "mock" }]);
    expect(fetchData).toBeCalled();
  });
  it("should handle take ticket dex", async () => {
    await wrapper.vm.takeTicketDex();
    expect(assignDexAssessment).toBeCalled();
    expect(fetchData).toBeCalled();
  });
  it("should handle filter search", () => {
    wrapper.vm.onSearch("mock");
    wrapper.vm.clearSearch();
    wrapper.vm.onBlur();
  });
  test("set periode method", () => {
    expect(wrapper.vm.startDate).toBeDefined();
    expect(wrapper.vm.endDate).toBeDefined();
    wrapper.vm.setDay({ id: 1 });
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setEndDate).toBeCalled();
    expect(setStartDate).toBeCalled();
  });
});
