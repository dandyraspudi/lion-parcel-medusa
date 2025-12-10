/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import Download from "@/app/ui/views/dex-assessment/list-ticket-dex/components/modal-download.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  onGetListDownloadReport,
  setOpenDownloadRequest
} from "../../../mocks/controllers/report-controller";
import {
  closeLoading,
  showErrorMessage,
  showLoading
} from "../../../mocks/controllers/main-app-controller";

describe("Test List Ticket DEX - Download", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Download, {
      props: {
        modelValue: true
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("render on mounted", () => {
    expect(wrapper).toBeTruthy();
  });

  it("define static data", () => {
    expect(wrapper.vm.filter).toMatchObject({
      startDate: "",
      endDate: ""
    });
    expect(wrapper.vm.isDisabled).toBeTruthy();
  });

  it("date picker", () => {
    wrapper.vm.setDateRange([null, null]);
    expect(wrapper.vm.filter.startDate).toBe(null);
    expect(wrapper.vm.filter.endDate).toBe(null);

    wrapper.vm.setDateRange(["2023-08-18", "2023-08-25"]);
    expect(wrapper.vm.filter.startDate).toBe("2023-08-18");
    expect(wrapper.vm.filter.endDate).toBe("2023-08-25");
    expect(wrapper.vm.isDisabled).toBeFalsy();

    wrapper.vm.onReset();
    expect(wrapper.vm.filter.startDate).toBe("");
    expect(wrapper.vm.filter.endDate).toBe("");
  });

  it("download data", async () => {
    // success
    DexAssessmentController.getDownloadReport = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();
    await wrapper.vm.onDownload();
    expect(showLoading).toBeCalled();
    expect(showErrorMessage).toBeCalled();
    expect(closeLoading).toBeCalled();

    // success
    DexAssessmentController.getDownloadReport = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper = factory();
    await wrapper.vm.onDownload();
    expect(showLoading).toBeCalled();
    expect(onGetListDownloadReport).toBeCalled();
    expect(setOpenDownloadRequest).toBeCalled();
    expect(closeLoading).toBeCalled();
  });
});
