import ProgressiveCommissionConfigurationList from "@/app/ui/views/progressive-commission-configuration/progressive-commission-configuration-list/index.vue";
import { mount } from "@vue/test-utils";
import { ProgressiveCommissionConfigurationController } from "@/app/ui/controllers/ProgressiveCommissionConfigurationController";
import { getProgressiveCommissionList } from "../../mocks/controllers/progressive-commission-configuration-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Progressive Commission Configuration List", () => {
  const factory = () => mount(ProgressiveCommissionConfigurationList, {
    global: {
      mocks: {
        $router: mockRouter
      }
    }
  });

  test("should render progressive commission configuration list", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test("should show data if data is not empty", () => {
    ProgressiveCommissionConfigurationController.progressiveCommissionList.data = [
      {
        cpcId: 98,
        cpcName: "Progressive commision Mei",
        cpcStartDate: "2022-05-01T00:00:00+07:00",
        cpcEndDate: "2022-05-31T23:59:59+07:00",
        cpcAppliedTo: "pos",
        cpcTermCondition: "Test description",
        cpcBookingSource: "shipment",
        cpcShipmentPrefix: "AG,AD,AI",
        cpcReference: "publish_rate",
        cpcCreatedAt: "2022-08-03T10:52:28+07:00",
        cpcCreatedBy: 0,
        cpcUpdatedAt: "2022-08-03T14:21:24+07:00",
        cpcUpdatedBy: 3088,
        cpcDetail: [],
        cpcCreatedName: "",
        cpcStatus: "EXPIRED"
      }
    ];
    const wrapper = factory();

    expect(getProgressiveCommissionList).toBeCalled();
    expect(wrapper.text()).toContain("ID Program");
    expect(wrapper.text()).toContain("Tanggal Berlaku");
    expect(wrapper.text()).toContain("Berlaku Untuk");
  });

  test("should change isOpenSelectStatus value to true when call onOpenSelectStatus", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelectStatus();
    expect(wrapper.vm.isOpenSelectStatus).toBeTruthy();
  });

  test("should change isOpenSelectStatus value to false when call onCloseSelectStatus", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSelectStatus();
    expect(wrapper.vm.isOpenSelectStatus).toBeFalsy();
  });

  test("should set filterStatus value, call onCloseSelectStatus and getConfigurationList when call onSelectStatus", () => {
    const wrapper = factory();
    wrapper.vm.onSelectStatus("Active", "active");
    expect(wrapper.vm.filterStatus).toBe("active");
    expect(wrapper.vm.isOpenSelectStatus).toBeFalsy();
    expect(getProgressiveCommissionList).toBeCalled();
  });

  test("should go to create", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/commission-configuration/progressive-commisson/add`
    );
  });

  test("should go to detail", () => {
    const wrapper = factory();
    wrapper.vm.goToDetail({cpcId: 98});
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/commission-configuration/progressive-commisson/98`
    );
  });
});