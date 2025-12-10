/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ReportFeature from "@/app/ui/views/report/index.vue";
import {
  getLastSyncSttReport,
  onGetListDownloadReport
} from "../../mocks/controllers/report-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities } from "@/domain/entities/Account";

describe("Test Feature Report", () => {
  test("able to mounted successfully", () => {
    AccountController.accountData =  new AccountEntities();
    const wrapper = mount(ReportFeature);
    expect(onGetListDownloadReport).toBeCalled();
    expect(wrapper.vm.isSubConsole).toBeFalsy();
    expect(wrapper.vm.isPosBranch).toBeFalsy();
    wrapper.unmount();
  });
  test("able to unmounted successfully", () => {
    const wrapper = mount(ReportFeature);
    expect(wrapper).toBeTruthy();
  });
  test("search function", () => {
    const wrapper = mount(ReportFeature);
    wrapper.vm.onSearch("mock");
    expect(wrapper.vm.searchValue).toEqual("mock");
    wrapper.vm.onSearch("Kejarcuan");
    expect(wrapper.vm.searchValue).toEqual("Kejarcuan");
    wrapper.vm.onClearSearch();
    expect(wrapper.vm.searchValue).toEqual("");
    wrapper.vm.onSearch("mock123");
    wrapper.vm.tmpReportListData = [{
      title: 'mock',
      detail: [{
        title: 'mock123',
        permission: true
      }]
    }];

  });
  test("get last sync for laporan stt", () => {
    const wrapper = mount(ReportFeature);
    wrapper.vm.onModalDownload({
      title: "Laporan STT",
      description: "STT"
    });
    expect(getLastSyncSttReport).toBeCalled();
  });
});
