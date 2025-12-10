/* eslint-disable @typescript-eslint/camelcase */
import { config, mount } from "@vue/test-utils";
import PickupManifest from "@/app/ui/views/out-going-shipment/pickup-manifest/index.vue";
import CreatePickupManifest from "@/app/ui/views/out-going-shipment/pickup-manifest/component/create-form/index.vue";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";
import {
  fetchPickupManifestList,
  getPrintDataList,
  setPeriodeStart,
  setPeriodeEnd,
  setErrorPrintList,
} from "../../../mocks/controllers/pickup-manifest-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PickupManifestData } from "@/domain/entities/PickupManifest";
import { Pagination } from "@/domain/entities/Pagination";

const createNewVehicle = jest.fn();
const getVehicles = jest.fn();

jest.mock("@/app/ui/controllers/VehicleController", () => ({
  VehicleController: {
    createNewVehicle: () => createNewVehicle(),
    getVehicles: () => getVehicles(),
    vehicles: {
      data: []
    }
  }
}));

const periodsValue = ["2022-01-01", "2022-01-31"];
const item = {
  pickupManifestId: 1
};
const mockRouter = {
  push: jest.fn()
};
describe("Test List Pickup Manifest", () => {
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  const factory = () =>
    mount(PickupManifest, {
      global: {
        mocks: {
          ...config.global.mocks,
          $route: { meta: { title: "Pickup" } },
          $router: mockRouter
        }
      },
      attachTo: elem
    });

  it("should call fetch list pup on mounted", async () => {
    const wrapper = factory();
    await wrapper.trigger("click")
    expect(fetchPickupManifestList).toBeCalled();
    expect(setPeriodeStart).toBeCalled();
    expect(setPeriodeEnd).toBeCalled();
    wrapper.unmount()
  });

  it("should set periode on filter", () => {
    const wrapper = factory();
    wrapper.vm.setPeriode(periodsValue);

    expect(setPeriodeStart).toBeCalled();
    expect(setPeriodeEnd).toBeCalled();
  });

  it("should go to router create when click create", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();

    expect(mockRouter.push).toHaveBeenCalledWith("/pickup-manifest/create");
  });

  it("should print label", () => {
    PickupManifestController.isErrorPrintList = false;
    PickupManifestController.isErrorCausePrintList = "";

    const wrapper = factory();
    wrapper.vm.onPrintLabel(item);

    expect(getPrintDataList).toBeCalled();
  });

  it("should print manifest", () => {
    PickupManifestController.isErrorPrintList = false;
    PickupManifestController.isErrorCausePrintList = "";

    const wrapper = factory();
    wrapper.vm.printManifest(item);

    expect(getPrintDataList).toBeCalled();
  });

  it("should print manifest try load", () => {
    const wrapper = factory();
    wrapper.vm.printManifestTryLoad();

    expect(getPrintDataList).toBeCalled();
  });

  it("should close modal when error print", () => {
    const wrapper = factory();
    wrapper.vm.closeModalErrorPrintList();

    expect(setErrorPrintList).toBeCalled();
    expect(PickupManifestController.isErrorCausePrintList).toBeFalsy();
  });

  it("should loading is close when data error msg show", () => {
    PickupManifestController.isLoadingPrintDataList = false;
    const wrapper = factory();
    expect(wrapper.vm.isLoadingPrintList).toBe(false);
  });

  it("should show error type when there is error load data", () => {
    PickupManifestController.isErrorCausePrintList = "Server Error";
    const wrapper = factory();
    expect(wrapper.vm.errorCausePrintList).toBe("Server Error");
  });

  it("should get validation account", () => {
    AccountController.validationAccount = true
    const wrapper = factory();
    expect(wrapper.vm.validationAccount).toBeTruthy()
  });

  it("should render list pickup manifest", () => {
    PickupManifestController.pickupManifestList.data = [new PickupManifestData(
      1,
      "mock",
      "mock",
      "mock",
      1,
      1,
      1,
      1,
      "mock",
      "mock",
      "mock",
      "mock",
      "mock",
      "mock",
      "mock",
      "mock"
    )]
    PickupManifestController.pickupManifestList.pagination = new Pagination(1, 10)
    const wrapper = factory();
    const action:any = wrapper.vm.columns[11]
    action.styleButton().clickFunction()
    expect(wrapper.vm.columns).toBeTruthy()
  });
});

describe("Test Delete Pickup Manifest", () => {
  const factory = () => mount(CreatePickupManifest);

  it("should show pop up delete pup", () => {
    const wrapper = factory();
    wrapper.vm.onShowDelete();

    expect(wrapper.vm.errorSttNumberDelete).toBe("");
    expect(wrapper.vm.showDeleteSttNumber).toBeTruthy();
    expect(wrapper.vm.sttNumberToDelete).toBe("");
    expect(wrapper.vm.sttNumberSuccessDelete).toBe("");
  });

  it("should hide pop up delete pup", () => {
    const wrapper = factory();
    wrapper.vm.onCloseDelete();

    expect(wrapper.vm.showDeleteSttNumber).toBeFalsy();
    expect(wrapper.vm.sttNumberListTrash).toEqual([]);
  });
});

