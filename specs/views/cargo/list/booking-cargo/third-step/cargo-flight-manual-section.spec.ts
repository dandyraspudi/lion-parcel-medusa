import { NGenController } from "@/app/ui/controllers/NGenController";
import CargoFlightManualSection from "@/app/ui/views/cargo/booking-cargo/third-step/cargo-flight-manual-section.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { showMessageModal } from "../../../../../mocks/controllers/main-app-controller";
import { setFillForm, setUpdateFromBookingCargoNumber } from "../../../../../mocks/controllers/cargo-controller";

describe("Test cargo flight manual section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoFlightManualSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cargo flight manual section", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should set form booking cargo number", () => {
    wrapper.vm.updateFormBookingCargoNumber("mock-123");
    expect(setUpdateFromBookingCargoNumber).toHaveBeenCalled();
  });

  it("should success check awb number to nGen", async () => {
    await wrapper.vm.onCheckAwb();
    expect(setFillForm).toHaveBeenCalled();

    // set data for next test
    NGenController.checkAwbToNgen = jest
      .fn()
      .mockResolvedValue({ errorAwb: "AWB does not exist" });
  });

  it("should error awb not exist on check awb number", async () => {
    await wrapper.vm.onCheckAwb();
    expect(showMessageModal).toHaveBeenCalled();

    // set data for next test
    NGenController.checkAwbToNgen = jest.fn().mockResolvedValue({});
  });

  it("should error on check awb number", async () => {
    await wrapper.vm.onCheckAwb();
    expect(showMessageModal).toHaveBeenCalled();
  });
});
