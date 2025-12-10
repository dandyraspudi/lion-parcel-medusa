/* eslint-disable @typescript-eslint/camelcase */
import { KejarCuanConfigurationController } from "@/app/ui/controllers/KejarCuanConfigurationController";
import KejarCuanList from "@/app/ui/views/kejar-cuan-configuration/index.vue";
import { KejarCuanConfigurationListData } from "@/domain/entities/KejarCuan";
import { mount } from "@vue/test-utils";

const initKejarCuanConfigurationList = jest.fn();

jest.mock("@/app/ui/controllers/KejarCuanConfigurationController", () => ({
  KejarCuanConfigurationController: {
    initKejarCuanConfigurationList: () => initKejarCuanConfigurationList(),
    isError: false,
    errorCause: "",
    isLoading: false,
    kejarCuanConfigurationList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    }
  }
}));

describe("Kejar Cuan Configuration List", () => {
  const factory = () => mount(KejarCuanList);

  test("should call init get list on mounted", () => {
    factory();
    expect(initKejarCuanConfigurationList).toBeCalled();
  });

  test("should display data not found message", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });

  test("should display kejarcuan configuration list", () => {
    KejarCuanConfigurationController.kejarCuanConfigurationList.data = [
      new KejarCuanConfigurationListData({
        id: 0,
        name: "",
        startDate: "",
        endDate: "",
        createdAt: "",
        createdBy: "",
        status: "",
        minIncome: 0,
        maxIncome: 0,
        milestones: [],
        toc: "",
        type: "",
        updated_at: "",
        updated_by: 0,
        validDateEnd: "",
        validDateStart: ""
      })
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("ID Program");
    expect(wrapper.text()).toContain("Nama Program");
    expect(wrapper.text()).toContain("Tanggal Berlaku");
  });
});
