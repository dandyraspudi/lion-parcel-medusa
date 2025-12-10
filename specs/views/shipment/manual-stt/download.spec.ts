import { mount } from "@vue/test-utils";
import DownloadManualStt from "@/app/ui/views/shipment/manual-stt/component/download.vue";
import { _onGetListPartner } from "../../../mocks/controllers/client-controller";
import {
  downloadFile,
  setOpenModalSuccess
} from "../../../mocks/controllers/manual-stt-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test manual stt download Component", () => {
  const wrapper = mount(DownloadManualStt);
  it("should render manual stt download", () => {
    expect(wrapper).toBeDefined();
  });

  it("should handle select search origin ", () => {
    wrapper.vm.onOpenSelectSearchClientPartner();
    expect(wrapper.vm.statusSelectSearchClientPartner).toBe(true);
    expect(_onGetListPartner).toBeCalled();
    wrapper.vm.onSelectSearchClientPartner("mock", "mock", "mock");
    expect(wrapper.vm.selectSearchClientPartnerValue).toBe("mock");
    expect(wrapper.vm.selectSearchClientPartnerType).toBe("mock");
    expect(wrapper.vm.selectSearchClientPartnerID).toBe("mock");
    wrapper.vm.onCloseSelectSearchClientPartner();
    expect(wrapper.vm.statusSelectSearchClientPartner).toBe(false);
    wrapper.vm.onChooseSelectSearchClientPartner("mock", "mock");
    expect(wrapper.vm.selectSearchClientPartnerValue).toBe("mock");
    expect(wrapper.vm.statusSelectSearchClientPartner).toBe(false);
  });
  it("should handle status renewal ", () => {
    wrapper.vm.onOpenStatusSelectRenewal();
    expect(wrapper.vm.statusSelectRenewal).toBe(true);
    wrapper.vm.onCloseStatusSelectRenewal();
    expect(wrapper.vm.statusSelectRenewal).toBe(false);
    wrapper.vm.onSelectStatusRenewal("mock", "mock");
    expect(wrapper.vm.statusNameRenewal).toBe("mock");
    expect(wrapper.vm.statusNameRenewal).toBe("mock");
  });
  it("should handel download file", () => {
    wrapper.vm.downloadFile();
    expect(downloadFile).toBeCalled();
    wrapper.vm.onCloseSuccess();
    expect(setOpenModalSuccess).toBeCalled();
  });
});
