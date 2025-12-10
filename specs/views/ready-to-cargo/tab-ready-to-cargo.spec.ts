import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import ReadyToCargoList from "@/app/ui/views/cargo/ready-to-cargo/tab-ready-to-cargo.vue";
import {
  ReadyToCargo,
  ReadyToCargoListEntities
} from "@/domain/entities/ReadyToCargo";
import { mount } from "@vue/test-utils";
import {
  closeMessageModal,
  getDetailReadyToCargo,
  getReadyToCargoList,
  setReadyToCargoDetail,
  showMessageModal
} from "../../mocks/controllers/ready-to-cargo-controller";

const mockRoute = {
  meta: {
    name: "Siap di Kargo"
  }
};
const mockRouter = {
  push: jest.fn((value) => value)
};
ReadyToCargoController.getReadyToCargoList = jest.fn().mockResolvedValue({
  data: [
    new ReadyToCargo({
      id: 1,
      noReadyToCargo: "111",
      totalBagging: 10,
      originName: "mock",
      destinationName: "mock",
      totalPieces: 100,
      cargoType: "TRAIN",
      status: "Harus"
    }),
    new ReadyToCargo({
      id: 1,
      noReadyToCargo: "111",
      totalBagging: 10,
      originName: "mock",
      destinationName: "mock",
      totalPieces: 100,
      cargoType: "TRAIN",
      status: "Siap"
    })
  ],
  pagination: {
    page: 1,
    limit: 20
  }
});
describe("Tab List Ready to Cargo Page", () => {
  const factory = () =>
    mount(ReadyToCargoList, {
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter
        }
      }
    });
  test("if mounted/created, call get list ready to cargo", async () => {
    const wrapper = factory();
    wrapper.vm.readyToCargoList = new ReadyToCargoListEntities({
      pagination: {
        page: 1,
        limit: 20
      },
      data: [
        new ReadyToCargo({
          id: 1,
          noReadyToCargo: "111",
          totalBagging: 10,
          originName: "mock",
          totalPieces: 100,
          cargoType: "TRAIN",
          destinationName: "mock",
          status: "Harus"
        }),
        new ReadyToCargo({
          id: 1,
          noReadyToCargo: "111",
          totalBagging: 10,
          originName: "mock",
          totalPieces: 100,
          cargoType: "TRAIN",
          destinationName: "mock",
          status: "Siap"
        })
      ]
    });
    expect(getReadyToCargoList).toBeDefined();
    expect(setReadyToCargoDetail).toBeCalled();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.filter).toBeDefined();
    expect(wrapper.vm.isAdvancedFilterOpened).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.statusData).toBeDefined();
    expect(wrapper.vm.statusSelect).toBeDefined();
    expect(wrapper.vm.errCause).toBeDefined();
  });
  test("action advanced filter", async () => {
    const wrapper = factory();
    //  on Opened Advanced Filter
    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();

    // on Reset Advanced Filter
    wrapper.vm.onResetAdvancedFilter();
    wrapper.vm.onChangeAdvancedFilter("");
  });
  test("action on search", async () => {
    const wrapper = factory();
    wrapper.vm.onSearch("RTC-1");
    expect(wrapper.vm.filter.search).toBe("RTC-1");
    expect(wrapper.vm.readyToCargoList.pagination.page).toBe(1);
    expect(wrapper.vm.readyToCargoList.pagination.limit).toBe(20);
  });
  test("action on select status", async () => {
    const wrapper = factory();
    wrapper.vm.onSelectStatus("Harus Dikargo", "Sudah Siap");
    expect(wrapper.vm.filter.status).toBe("Sudah Siap");
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(getReadyToCargoList).toBeDefined();
  });
  test("action show modal detail process cargo", async () => {
    const wrapper = factory();
    wrapper.vm.showModalDetailProcessCargo(new ReadyToCargo());
    expect(showMessageModal).toBeDefined();
    expect(closeMessageModal).toBeDefined();
    expect(getDetailReadyToCargo).toBeDefined();
  });
  test("get title route name", async () => {
    const wrapper = factory();
    const routeName = "Siap di Kargo";
    expect(wrapper.vm.getCurrentRoute).toBe(routeName);
  });
  test("page contain total koli and tipe kargo", async () => {
    const wrapper = factory();
    wrapper.vm.readyToCargoList = new ReadyToCargoListEntities({
      pagination: {
        page: 1,
        limit: 20
      },
      data: [
        new ReadyToCargo({
          id: 1,
          noReadyToCargo: "111",
          totalBagging: 10,
          originName: "mock",
          totalPieces: 100,
          cargoType: "TRAIN",
          destinationName: "mock",
          status: "Harus"
        }),
        new ReadyToCargo({
          id: 1,
          noReadyToCargo: "111",
          totalBagging: 10,
          originName: "mock",
          totalPieces: 100,
          cargoType: "TRAIN",
          destinationName: "mock",
          status: "Siap"
        })
      ]
    });
    expect(wrapper.text()).toContain('Total Koli');
    expect(wrapper.text()).toContain('Tipe Kargo');
  });
  test("go to create ready to cargo", async () => {
    const wrapper = factory();
    wrapper.vm.goToCreate()
    expect(mockRouter.push).toHaveBeenCalledWith("/siap-kargo/create");
  });
});
