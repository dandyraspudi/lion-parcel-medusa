/* eslint-disable @typescript-eslint/no-empty-function */
import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-table-expand.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { SummaryTopDex } from "@/domain/entities/DexAssessment";

DexAssessmentController.filter = {
  ...DexAssessmentController.filter,
  startDate: "01/03/2020",
  endDate: "01/03/2020",
  reasonCode: "RES",
  city: {
    code: "DJB"
  },
  clickFilter: false,
  partnerId: 1
};

describe("DEX Assessment - Section Table Expand", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {
        title: "Mock Title"
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("partner data", () => {
    for (const item of wrapper.vm.columns("partner")) {
      if (item.advancedStyle) {
        item.advancedStyle(new SummaryTopDex());
      }

      if (item.render) {
        item.render(new SummaryTopDex());
      }

      if (item.styleButton) {
        item.styleButton(new SummaryTopDex()).clickFunction();
      }
    }
  });

  it("courier data", () => {
    for (const item of wrapper.vm.columns("courier")) {
      if (item.render) {
        item.render(new SummaryTopDex());
      }

      if (item.styleButton) {
        item.styleButton(new SummaryTopDex()).clickFunction();
      }
    }
  });

  it("expand row", () => {
    wrapper.vm.partnerData = new ResponsePayloadV2({
      data: [
        new SummaryTopDex({
          expand: false
        })
      ]
    });
    wrapper.vm.onExpandCourier(wrapper.vm.partnerData.data[0], 0);
    expect(wrapper.vm.partnerData.data[0]).toMatchObject(
      new SummaryTopDex({
        expand: true
      })
    );
    expect(wrapper.vm.partnerData.data[0].expand).toBeTruthy();

    wrapper.vm.partnerData = new ResponsePayloadV2({
      data: [
        new SummaryTopDex({
          expand: false,
          courierData: [new SummaryTopDex()]
        })
      ]
    });
    wrapper.vm.onExpandCourier(wrapper.vm.partnerData.data[0], 0);
    expect(wrapper.vm.partnerData.data[0]).toMatchObject(
      new SummaryTopDex({
        expand: true,
        courierData: [new SummaryTopDex()]
      })
    );
    expect(wrapper.vm.partnerData.data[0].expand).toBeTruthy();

    wrapper.vm.partnerData = new ResponsePayloadV2({
      data: [
        new SummaryTopDex({
          expand: true
        })
      ]
    });
    wrapper.vm.onExpandCourier(wrapper.vm.partnerData.data[0], 0);
    expect(wrapper.vm.partnerData.data[0]).toMatchObject(new SummaryTopDex());
    expect(wrapper.vm.partnerData.data[0].expand).toBeFalsy();
  });

  it("fetch data", async () => {
    // success
    DexAssessmentController.getSummaryTopDex = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: [
          new SummaryTopDex({
            partnerId: 1
          })
        ]
      })
    );
    wrapper = factory();

    await wrapper.vm.fetchSummaryTopDex("partner");
    expect(wrapper.vm.partnerData.data.length).toBe(1);
    expect(wrapper.vm.partnerData.loading).toBeFalsy();

    await wrapper.vm.fetchSummaryTopDex("courier");
    expect(wrapper.vm.courierData.loading).toBeFalsy();

    // error
    DexAssessmentController.getSummaryTopDex = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchSummaryTopDex("partner");
  });

  it("empty table data", async () => {
    DexAssessmentController.filter = {
      ...DexAssessmentController.filter,
      reasonCode: "",
      startDate: "",
      endDate: "",
      statusDisputePartner: "",
      statusFollowup: "",
      city: "",
      clickFilter: false
    };
    wrapper = factory();
    expect(wrapper.vm.isEmpty).toBeTruthy();

    DexAssessmentController.filter = {
      ...DexAssessmentController.filter,
      reasonCode: "RES",
      startDate: "01/01/2020",
      endDate: "01/01/2020",
      statusDisputePartner: "",
      statusFollowup: "",
      city: "CGK" as any,
      clickFilter: false
    };
    wrapper = factory();
    expect(wrapper.vm.isEmpty).toBeFalsy();
  });

  it("on success fetch data", () => {
    DexAssessmentController.filter = {
      ...DexAssessmentController.filter,
      clickFilter: true
    };
    wrapper = factory();

    const data = new ResponsePayloadV2({
      data: [new SummaryTopDex({})]
    });
    wrapper.vm.onPartnerData(data);
    wrapper.vm.onCourierData(data);
  });

  it("download", async () => {
    // success
    DexAssessmentController.getDownload = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper = factory();

    await wrapper.vm.onDownload(
      new SummaryTopDex({
        partnerId: 1
      })
    );

    // error
    DexAssessmentController.getDownload = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.onDownload(
      new SummaryTopDex({
        partnerId: 1
      })
    );
  });

  it("filter order", async () => {
    wrapper.vm.selectOrderConsoleDispute();
  });
});
