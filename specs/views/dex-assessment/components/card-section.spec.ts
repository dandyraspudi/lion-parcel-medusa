/* eslint-disable @typescript-eslint/camelcase */
import CardSection from "@/app/ui/views/dex-assessment/component/card-section.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import Rox from "rox-browser";

import {
  DexAssessmentData,
  DexAssessmentList,
  DexAssessmentSummary
} from "@/domain/entities/DexAssessment";
import { FlagsPermissionDexAssessment } from "@/feature-flags/flags-permission-dex-assessment";
import {
  setNotificationTicket,
  submitTicketDexAssesmentL1,
  setSearch,
  setFilterReasonCode,
  setFirstPage,
  setIsFirstLanding,
  setStatusDisputePartner,
  setStartDate,
  setEndDate,
  getDexAssessmentSummaryOnly,
  setDexAssessmentSummary,
  getDexAssessmentListOnly,
  setDexAssessmentList
} from "../../../mocks/controllers/dex-assesment-controller";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import {
  closeErrorMessage,
  closeMessageModal,
  showErrorMessage,
  showLoading
} from "../../../mocks/controllers/main-app-controller";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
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
  daSourceDex = "Genesis";
  constructor(fields?: Partial<Params>) {
    Object.assign(this, fields);
  }
}

describe("Test Card Section Component Dex Assessment", () => {
  let wrapper: VueWrapper<any>;
  const factory = (param: Params) =>
    mount(CardSection, {
      props: {
        data: new DexAssessmentData({
          ...param,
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
          daDeliveryAddressDex: "MOCK"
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

  it("should render on mounted", () => {
    const mockWindowOpen = jest.fn();
    window.open = mockWindowOpen;
    expect(wrapper.vm.daReasonDexAssessment).toBeTruthy();
    expect(wrapper.vm.daSourceDexAssessment).toBeTruthy();
    wrapper.vm.openLink("3219382103210");
    expect(mockWindowOpen).toBeCalled();
  });

  it("should called submit ticket dex assesment L1", () => {
    wrapper = factory(
      new Params({
        daPhotoProofAssessment: true,
        daReasonDexAssessment: true,
        daLocationDexAssessment: true,
        daSourceDexAssessment: true
      })
    );
    wrapper.vm.doneDEX();
    DexAssessmentController.submitTicketDexAssesmentL1 = jest
      .fn()
      .mockResolvedValue(
        new ResponsePayloadV2({
          success: true,
          code: 200,
          message: "success"
        })
      );
    expect(submitTicketDexAssesmentL1).toHaveBeenCalled();
    // expect()

    // error edit config
    wrapper = factory(
      new Params({ roleType: "Agent DEX L2", daSourceDexAssessment: false })
    );
    wrapper.vm.doneDEX();
    DexAssessmentController.submitTicketDexAssesmentL1 = jest
      .fn()
      .mockRejectedValueOnce(new Error(""));
    expect(submitTicketDexAssesmentL1).toHaveBeenCalled();
  });

  it("should be statusDisputeAgenDexL2 to be approved after click approvedDEX", () => {
    wrapper = factory(
      new Params({ roleType: "Agent DEX L2", daFinishedPartnerDate: "MOCK" })
    );
  });
  it("should be statusDisputeAgenDexL2 to be approved after click approvedDEX", () => {
    wrapper = factory(
      new Params({ roleType: "Agent DEX L2", daFinishedPartnerDate: "MOCK" })
    );
  });
  it("should handle toggle checkbox", () => {
    wrapper = factory(
      new Params({
        roleType: "Agent DEX L1",
        daFinishedPartnerDate: "MOCK",
        daSourceDexAssessment: false
      })
    );
    wrapper.vm.toggleCheckbox(true, "photo");
    expect(wrapper.vm.data.daPhotoProofAssessment).toBe(false);
    wrapper.vm.toggleCheckbox(true, "reason");
    expect(wrapper.vm.data.daReasonDexAssessment).toBe(false);
    wrapper.vm.toggleCheckbox(true, "location");
    expect(wrapper.vm.data.daLocationDexAssessment).toBe(false);
    wrapper.vm.toggleCheckbox(true, "source");
    expect(wrapper.vm.data.daSourceDexAssessment).toBe(false);
  });
  it("should handle go to detail", () => {
    wrapper.vm.toDetail(98);
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/dex-assessment-l1/detail/98`
    );
  });
  it("should handle action modal images", () => {
    wrapper.vm.actionModalPreview(true, "console");
    expect(wrapper.vm.showPreviewImage).toBe(true);
    expect(wrapper.vm.images).toBe(wrapper.vm.data.daProofPhotoDisputePartner);
    wrapper.vm.actionModalPreview(true, "dex");
    expect(wrapper.vm.showPreviewImage).toBe(true);
    expect(wrapper.vm.images).toBe(wrapper.vm.data.daDeliveryProofPhoto);
  });
  it("should handle on proses select", () => {
    wrapper.vm.onOpenprosesSelect();
    expect(wrapper.vm.prosesSelect).toBe(true);
    wrapper.vm.onSelectproses("mock", "mock");
    expect(wrapper.vm.prosesName).toBe("mock");
    wrapper.vm.onCloseprosesSelect();
    expect(wrapper.vm.prosesSelect).toBe(false);
  });
  it("should handle click to whatsapp", () => {
    const mockWindowOpen = jest.fn();
    window.open = mockWindowOpen;
    wrapper.vm.goToWhatsapp("0856751089776347");
    expect(mockWindowOpen).toBeCalled();
  });

  it("approve or reject", async () => {
    DexAssessmentController.submitTicketDexAssesmentL1 = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    DexAssessmentController.getDexAssessmentSummaryOnly = jest
      .fn()
      .mockResolvedValue(new DexAssessmentSummary());
    DexAssessmentController.getDexAssessmentListOnly = jest
      .fn()
      .mockResolvedValue(new DexAssessmentList());
    wrapper = factory(new Params());

    // approve
    await wrapper.vm.approveDex();
    expect(wrapper.vm.statusDisputeAgenDexL2).toBe("approved");
    expect(closeMessageModal).toHaveBeenCalled();
    expect(closeErrorMessage).toHaveBeenCalled();
    expect(showLoading).toHaveBeenCalled();

    // rejected
    DexAssessmentController.submitTicketDexAssesmentL1 = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory(new Params());
    await wrapper.vm.rejectedDex();
    expect(wrapper.vm.statusDisputeAgenDexL2).toBe("rejected");
  });

  it("uneditable source dex", () => {
    wrapper = factory(
      new Params({
        daSourceDexAssessment: true,
        daSourceDex: "Genesis"
      })
    );
    expect(wrapper.vm.uneditableSourceDex).toBe(true);
    wrapper.vm.toggleCheckbox(false, "source");

    wrapper = factory(
      new Params({
        daSourceDexAssessment: true,
        daSourceDex: "Driver App"
      })
    );
    expect(wrapper.vm.uneditableSourceDex).toBe(false);
    wrapper.vm.toggleCheckbox(false, "source");
  });

  it("deliveryDate", () => {
    expect(wrapper.vm.deliveryDate("2024-01-15T10:19:05+09:00")).toBe(
      "15 January 2024, 10:19 WIT"
    );
  });
});
