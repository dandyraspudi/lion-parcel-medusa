import { mount } from "@vue/test-utils";
import Outgoing from "@/app/ui/views/dashboard/component/console/current-stt/incoming-outgoing/index.vue";
import { getCutOffConsoleOutgoingStt, getListPosFollowUpDashboard, onToDetail, setSorting } from "../../../../../../mocks/controllers/dashboard-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

describe('Test Outgoing Component', () => {
  const factory = () => mount(Outgoing);

  test('should render outgoing component', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test('should show data if data not empty', () => {
    DashboardController.posFollowUpData = new ResponsePayloadV2({
      success: false,
      code: 0,
      message: "",
      pagination: {
        allTotalData: 0,
        limit: 20,
        page: 1,
        totalData: 100
      },
      data: [
        {
          posCode: "POS1703",
          posName: "LION PARCEL BENDUNGAN JAGO",
          phoneNumber: "081290002521",
          unprocessed: 144,
          backlogToday: 36,
          backlog: 0,
          hanging: 15
        }
      ],
    });
    const wrapper = factory();
    expect(wrapper.text()).toContain("No");
    expect(wrapper.text()).toContain("Nama POS");
  });

  test('should return correct tabs', () => {
    const tabs = [
      {
        value: "outgoing",
        title: "Belum Diproses"
      },
      {
        value: "incoming",
        title: "Sudah Diproses"
      }
    ];
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.tabs)).toBe(JSON.stringify(tabs));
  });

  test('should call getCutOffConsoleOutgoingStt when call fetchData', () => {
    const wrapper = factory();
    wrapper.vm.fetchData();
    expect(getCutOffConsoleOutgoingStt).toHaveBeenCalled();
  });

  test('should call getListPosFollowUpDashboard when call fetchPosFollowUpData', () => {
    const wrapper = factory();
    wrapper.vm.fetchPosFollowUpData();
    expect(getListPosFollowUpDashboard).toHaveBeenCalled();
  });

  test('should call getListPosFollowUpDashboard when call fetchPosList', () => {
    const wrapper = factory();
    wrapper.vm.fetchPosList();
    expect(getListPosFollowUpDashboard).toHaveBeenCalled();
  });

  test('should return correct isDescending value', () => {
    const wrapper = factory();
    expect(wrapper.vm.isDescending).toBeFalsy();
  });

  test('should call setSorting and fetchPosFollowUpData when call onSorting', () => {
    const wrapper = factory();
    wrapper.vm.onSorting();
    expect(setSorting).toHaveBeenCalled();
    expect(getListPosFollowUpDashboard).toHaveBeenCalled();
  });

  test('should return correct onCheckDateAvailable value', () => {
    const start = new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const wrapper = factory();
    expect(wrapper.vm.onCheckDateAvailable(start, end)).toBeTruthy();
  });

  test('should call onToDetail when call goToDetail', () => {
    const item = {
      posCode: "POS1703",
      posName: "LION PARCEL BENDUNGAN JAGO",
      phoneNumber: "081290002521",
      unprocessed: 144,
      backlogToday: 36,
      backlog: 0,
      hanging: 15
    };
    const number = 10;
    const columnKey = "on_process";
    const wrapper = factory();
    wrapper.vm.goToDetail(item, number, columnKey);
    expect(onToDetail).toHaveBeenCalled();
  });
  
});
