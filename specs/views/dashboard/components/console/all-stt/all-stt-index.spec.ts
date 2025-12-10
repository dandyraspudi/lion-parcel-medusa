import { mount } from "@vue/test-utils";
import DashboardConsole from "@/app/ui/views/dashboard/component/console/all-stt/index.vue";
import LayoutCard from "@/app/ui/views/dashboard/component/console/all-stt/layout-card.vue";
import { getDashboardConsoleData, onDownloadXlsx, onToDetail, setDashboardConsoleData } from "../../../../../mocks/controllers/dashboard-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";

describe('Test All Stt Component', () => {
  const factory = () => mount(DashboardConsole);
  
  test('should render all stt component', () => {
    DashboardController.dashboardConsoleData = [
      {
        title: "STT Belum Diterima",
        key: "incomingNotReceived",
        accountType: "console",
        type: "incoming-received",
        status: "",
        loading: false,
        error: false,
        icon: "arrow-down",
        totalStt: 0,
        description: "Total STT yang belum sampai di Consolidator kota tujuan"
      },
      {
        title: "STT Belum Selesai",
        key: "incomingNotFinished",
        accountType: "console",
        type: "incoming-not-finished",
        status: "",
        loading: false,
        error: false,
        icon: "pod-dex",
        totalStt: 2,
        description: "Total STT yang sudah sampai di Consolidator kota tujuan tetapi belum selesai proses pengiriman"
      },
      {
        title: "STT Belum Diterima",
        key: "transitUndelivered",
        accountType: "console",
        type: "transit_undelivered",
        status: "",
        loading: false,
        error: false,
        icon: "arrow-up",
        totalStt: 0,
        description: "Total STT transit yang belum sampai di consolidator transit"
      },
      {
        title: "STT Belum Selesai",
        key: "transitUnfinished",
        accountType: "console",
        type: "transit_unfinished",
        status: "",
        loading: false,
        error: false,
        icon: "pod-dex",
        totalStt: 0,
        description: "Total STT transit yang sudah sampai di consol transit, namun belum selesai proses pengiriman"
      },
      {
        title: "STT Belum Diterima",
        key: "outgoingNotReceived",
        accountType: "console",
        type: "outgoing-received",
        status: "",
        loading: false,
        error: false,
        icon: "arrow-up",
        totalStt: 364,
        description: "Total STT yang belum diterima oleh Consolidator kota asal"
      },
      {
        title: "STT Bagging",
        key: "outgoingBagging",
        accountType: "console",
        type: "outgoing-not-finished",
        status: "BAGGING",
        loading: false,
        error: false,
        icon: "bagging",
        totalStt: 5,
        description: "Total STT berkota asal consolidator dengan status terakhir Bagging"
      }
    ];
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(setDashboardConsoleData).toHaveBeenCalled();
  });

  test('should return correct activeMenu value', () => {
    const wrapper = factory();
    expect(wrapper.vm.activeMenu).toBe("all-stt");
  });

  test('should set isLoadMore value when call onLoadMore', () => {
    const wrapper = factory();
    wrapper.vm.onLoadMore();
    expect(wrapper.vm.isLoadMore).toBeTruthy();
  });
});

describe('Test Layout Card Component', () => {
  const factory = () => mount(LayoutCard);

  test('should call getDashboardConsoleData when call fetchConsoleData', () => {
    const wrapper = factory();
    wrapper.vm.fetchConsoleData();
    expect(getDashboardConsoleData).toHaveBeenCalled();
  });
  
  test('should call onToDetail when call toDetail', () => {
    const wrapper = factory();
    wrapper.vm.toDetail();
    expect(onToDetail).toHaveBeenCalled();
  });

  test('should call onDownloadXlsx when call toDownload', () => {
    const wrapper = factory();
    wrapper.vm.toDownload();
    expect(onDownloadXlsx).toHaveBeenCalled();
  });

  test('should return correct styles value', () => {
    const styles = {backgroundColor: 'bg-', iconColor: 'text-'};
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.styles)).toBe(JSON.stringify(styles));
  });
});
