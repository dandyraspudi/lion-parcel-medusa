import TrackingCargo from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-cargo-tab/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import { onInitStt, onTrackCargo, setError } from "../../../mocks/controllers/tracking-controller"



describe("Test on tracking cargo page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TrackingCargo)
    TrackingController.showSttDetailCargo = true;
    TrackingController.trackingCargoData.cargoType = "truck"
    TrackingController.errorCause = ""
  })
  afterEach(() => {
    wrapper.unmount();
  });
  it("Should render init on mounted", async () => {
    expect(onInitStt).toBeCalled();
    expect(wrapper.vm.alertMessage?.title).toBe("");
  });
  it("should call track cargo", async () => {
    wrapper.vm.cargoNo = "mock";
    await wrapper.vm.trackCargo();
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.errorCause).toEqual("");
  });
  it("should not call track cargo if cargoNo empty", async () => {
    wrapper.vm.cargoNo = "";
    wrapper.vm.isAuth = true;
    await wrapper.vm.trackCargo();
    expect(wrapper).toBeTruthy();
  });
  test("on handle error cargo no", () => {
    wrapper.vm.handleErrorCargoNo();
    expect(setError).toBeCalled();
  });
});

describe("Test on tracking cargo page if plane", () => {
  let newWrapper: VueWrapper<any>;
  beforeEach(async () => {
    newWrapper = mount(TrackingCargo);
    TrackingController.trackingCargoData.cargoType = "plane"
    TrackingController.showSttDetailCargo = true;
    TrackingController.cargoHistoryNgen = [{
      flightNumber: "MOCK",
      flightDate: "MOCK",
      etd: "MOCK",
      eta: "MOCK",
      origin: "MOCK",
      destination: "MOCK",
      pieces: 0,
      grossWeight: 0,
      volumeWeight: 0,
      updatedBy: "MOCK",
      updatedOn: "MOCK",
      userAction: "MOCK",
      status: "MOCK",
    },
    {
      flightNumber: "MOCK",
      flightDate: "MOCK",
      etd: "",
      eta: "",
      origin: "MOCK",
      destination: "MOCK",
      pieces: 0,
      grossWeight: 0,
      volumeWeight: 0,
      updatedBy: "MOCK",
      updatedOn: "MOCK",
      userAction: "MOCK",
      status: "MOCK"
    }
    ]
  })
  afterEach(() => {
    newWrapper.unmount();
  });
  it("should column history is not empty", async () => {
    newWrapper.vm.cargoNo = "mock";
    await newWrapper.vm.trackCargo();
    expect(newWrapper.vm.columnsHistory.length).toBeGreaterThan(1);
  });
});
