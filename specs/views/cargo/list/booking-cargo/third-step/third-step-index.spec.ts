import { CargoController } from "@/app/ui/controllers/CargoController";
import BookingCargoThirdStep from "@/app/ui/views/cargo/booking-cargo/third-step/index.vue";
import { shallowMount, VueWrapper } from "@vue/test-utils";

describe("Test booking cargo third step", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(BookingCargoThirdStep);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render booking cargo third step", () => {
    expect(wrapper).toBeTruthy();
    CargoController.form.cargoType = "plane";
    CargoController.form.cargoTypeStatus = "manual";
  });

  it("should call gtm cargo when cargo plane manual", () => {
    expect(wrapper.vm.isCargoPlaneManual).toBeTruthy();
    CargoController.form.cargoType = "truck";
  });

  it("should not call gtm", () => {
    expect(wrapper.vm.isCargoPlaneManual).toBeFalsy();
  });
});
