import CargoList from "@/app/ui/views/cargo/index.vue";
import {
  fetchCargoList,
  searchAction,
  setAdvanceFilterData,
  setFirstPage,
  setPlaneBooking
} from "../../../mocks/controllers/cargo-controller";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities } from "@/domain/entities/Account";
/* eslint-disable @typescript-eslint/camelcase */

jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};

describe("Test Cargo List Index", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoList, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    AccountController.accountData = new AccountEntities({
      account_type: "partner"
    });
  });
  afterEach(() => {
    wrapper.unmount();
    AccountController.accountData = new AccountEntities({
      account_type: ""
    });
  });
  test("if mounted/created, call get list cargo", () => {
    expect(setFirstPage).toBeCalled();
    expect(setPlaneBooking).toBeCalled();
  });
  test("call fetch cargo list", () => {
    wrapper.vm.fetchCargoList();
    expect(fetchCargoList).toBeCalled();
  });
  test("on set periode", () => {
    wrapper.vm.setPeriode([new Date(), new Date()]);
    expect(setFirstPage).toBeCalled();
  });
  test("on click tab booking-success", () => {
    wrapper.vm.changeTabs("booking-success");
    expect(mockRouter.push).toHaveBeenCalledWith({ name: "booking-success" });
    wrapper.vm.goToCreate();
  });
  test("on click modal to create", () => {
    wrapper.vm.handlerModalSTTPaid(true);
    expect(wrapper.vm.showModalSTTPaid).toBe(true);
  });
  test("on search cargo", () => {
    wrapper.vm.onSearch("test");
    expect(searchAction).toBeCalled();
  });
  test("on clear search", () => {
    wrapper.vm.clearSearch();
    expect(wrapper.vm.search).toBe("");
    expect(searchAction).toBeCalled();
  });
  test("on advance filter cargo list", () => {
    wrapper.vm.onChangeAdvancedFilter({ cityDestinationCode: "CGK" });
    CargoController.cargoStatus = "";
    debounce(fetchCargoList, 500);
    expect(setAdvanceFilterData).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });
  test("on open advance filter cargo list", () => {
    wrapper.vm.onOpenedAdvancedFilter({ cityDestinationCode: "CGK" });
    expect(wrapper.vm.isAdvancedFilterOpened).toStrictEqual({
      cityDestinationCode: "CGK"
    });
  });
  test("on reset advance filter cargo list", () => {
    wrapper.vm.onResetAdvancedFilter({ cityDestinationCode: "CGK" });
    CargoController.cargoStatus = "";
    debounce(fetchCargoList, 500);
    expect(setAdvanceFilterData).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.periodeStart).toBeDefined();
    expect(wrapper.vm.periodeEnd).toBeDefined();
    expect(wrapper.vm.showModalSTTPaid).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.roleAccount).toBeDefined();
    expect(wrapper.vm.search).toBeDefined();
    expect(wrapper.vm.isCollapseSidebar).toBeDefined();
    expect(wrapper.vm.searchValue).toBeDefined();
    expect(wrapper.vm.advancedFilterData).toBeDefined();
  });
  it("should handle download excel", () => {
    wrapper.vm.download();
    expect(wrapper).toBeTruthy();
  });
});
