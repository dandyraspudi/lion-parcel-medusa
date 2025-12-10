import { shallowMount } from "@vue/test-utils";
import SelectSearch from "@/app/ui/components/select-search/index.vue";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";
import { addDriver, setErrorModal } from "../mocks/controllers/pickup-manifest-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Select Search Testing", () => {
  const options = ["Apel", "Pepaya", "Jeruk"];
  const placeholder = "Pilih Buah";
  const modelValue = "Apel";
  const wrapper = shallowMount(SelectSearch, {
    global: {
      mocks: {
        $router: mockRouter
      }
    },
    props: {
      options: options,
      modelValue: modelValue,
      placeholder: placeholder,
      serverSide: false
    }
  });
  test("berhasil mounting select", () => {
    expect(wrapper.vm.placeholder).toBe(placeholder);
    expect(wrapper.vm.dataOptions).toEqual(options);
    expect(wrapper.vm.filterSearch).toBe("Apel");
  });

  test("test filter client side", () => {
    wrapper.vm.onSearch({
      target: {
        value: "je"
      }
    });
    expect(wrapper.vm.dataOptions).toEqual(["Jeruk"]);
  });

  test("test select model value", () => {
    wrapper.vm.onChooseSelect("Jeruk");
    expect(wrapper.vm.filterSearch).toBe("");
  });

  test("test remove model value", () => {
    wrapper.vm.onChooseSelect("Apel");
    wrapper.vm.onChooseSelect("Apel");
    expect(wrapper.vm.filterSearch).toBe("");
  });

  test("should set openPlus, onFilter to false when call onFocus and not isDisabled", () => {
    wrapper.vm.onFocus();
    expect(wrapper.vm.openPlus).toBeFalsy();
    expect(wrapper.vm.onFilter).toBeFalsy();
  });

  test("should return correct ellipsisValue value", () => {
    expect(wrapper.vm.ellipsisValue("text")).toBe("text");
  });

  test("should set openPlus value when call handleOpenPlus", () => {
    wrapper.vm.handleOpenPlus(true);
    expect(wrapper.vm.openPlus).toBeTruthy();
  });

  test("should clear driver name and phone value when call clearDriverForm", () => {
    wrapper.vm.clearDriverForm();
    expect(wrapper.vm.driver.name).toBe("");
    expect(wrapper.vm.driver.phone).toBe("");
  });

  test("should clear licensePlate value when call clearLicensePlateForm", () => {
    wrapper.vm.clearLicensePlateForm();
    expect(wrapper.vm.licensePlate).toBe("");
  });

  test("should call addDriver when call submitDriver and driver name & phone is not empty", () => {
    wrapper.vm.driver.name = "name";
    wrapper.vm.driver.phone = "082111111111";
    wrapper.vm.submitDriver();
    expect(addDriver).toHaveBeenCalled();
  });

  test("should call clearLicensePlateForm and set openPlus to false when call submitLicensePlate", () => {
    wrapper.vm.licensePlate = "license";
    wrapper.vm.submitLicensePlate();
    expect(wrapper.vm.licensePlate).toBe("");
    expect(wrapper.vm.openPlus).toBeFalsy();
  });

  test("should return correct errorCause value", () => {
    expect(wrapper.vm.errorCause).toBe(PickupManifestController.errorCause);
  });

  test("should call setErrorModal when call handleErrorClose", () => {
    wrapper.vm.handleErrorClose();
    expect(setErrorModal).toHaveBeenCalled();
  });

  test("should set correct filterInputDriverPhone value", () => {
    const driverPhone = {
      target: {
        value: "082111111111"
      }
    };
    wrapper.vm.filterInputDriverPhone(driverPhone);
    expect(wrapper.vm.driver.phone).toBe("082111111111");
  });

  test("should set correct filterInputDriverName value", () => {
    const driverName = {
      target: {
        value: "name"
      }
    };
    wrapper.vm.filterInputDriverName(driverName);
    expect(wrapper.vm.driver.name).toBe("name");
  });

  test("should set correct filterInputLicensePlate value", () => {
    const driverLicense = {
      target: {
        value: ""
      }
    }
    wrapper.vm.filterInputLicensePlate(driverLicense);
    expect(wrapper.vm.licensePlate).toBe("");
  });

  test("should navigate to bedeficiary account page when call handleOpenEditBeneficiaryAccount", () => {
    wrapper.vm.handleOpenEditBeneficiaryAccount();
    expect(mockRouter.push).toHaveBeenCalledWith(`/cod-income/beneficiary-account`);
  });

  test("should add selectedIndex value when call onKeyUpAndDown and key is ArrowDown", () => {
    const key = {
      key: "ArrowDown"
    };
    wrapper.vm.onKeyUpAndDown(key);
    expect(wrapper.vm.selectedIndex).toBe(1);
  });

  test("should decrease selectedIndex value when call onKeyUpAndDown and key is ArrowUp", () => {
    const key = {
      key: "ArrowUp"
    };
    wrapper.vm.onKeyUpAndDown(key);
    expect(wrapper.vm.selectedIndex).toBe(0);
  });

  test("should call onKeyUpAndDown when call onKeyDown when key is ArrowDown", () => {
    const key = {
      key: "ArrowDown"
    };
    wrapper.vm.onKeyDown(key);
    expect(wrapper.vm.selectedIndex).toBe(1);
  });

  test("should call closeSelect when call onKeyDown when key is Tab", () => {
    const key = {
      key: "Tab"
    };
    wrapper.vm.onKeyDown(key);
    expect(wrapper.vm.isOpenMenu).toBeFalsy();
  });
});
