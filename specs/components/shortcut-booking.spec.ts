import { shallowMount, VueWrapper } from "@vue/test-utils";
import ShortcutBooking from "@/app/ui/views/dashboard/component/shortcut-booking/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";

const mockRouter = {
  push: jest.fn()
};

describe("Test Shortcut Booking Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(ShortcutBooking, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render shortcut booking successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  // test("should go to create booking shipment when call goToCreate and validationAccount is true", () => {
  //   AccountController.validationAccount = true;
  //   wrapper.vm.goToCreate();
  //   expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/create");
  // });
  //
  // test("should go to create client booking shipment when call goToCreateClientBook and validationAccount is true", () => {
  //   AccountController.validationAccount = true;
  //   wrapper.vm.goToCreateClientBook();
  //   expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/create-client");
  // });
  //
  // test("should go to create booking shipment when call goToCreateShipmentBook and validationAccount is true", () => {
  //   AccountController.validationAccount = true;
  //   wrapper.vm.goToCreateShipmentBook();
  //   expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/create/by-shipment-id");
  // });
  //
  // test("should go to create instant booking shipment when call goToInstantBooking and validationAccount is true", () => {
  //   AccountController.validationAccount = true;
  //   wrapper.vm.goToInstantBooking();
  //   expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/create/instant-booking-shipment");
  // });

  test("should return correct accountType value", () => {
    expect(wrapper.vm.accountType).toBe(AccountController.accountData.account_type);
  });

  test("should return correct accountTypeDetail value", () => {
    expect(wrapper.vm.accountTypeDetail).toBe(AccountController.accountData.account_type_detail.type);
  });
});
