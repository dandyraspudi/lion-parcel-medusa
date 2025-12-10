import ModalErrorBalance from "@/app/ui/views/shipment/booking/component/modal-error-balance.vue";
import ModalErrorNotAllowEdit from "@/app/ui/views/shipment/booking/component/modal-error-not-allow-edit.vue";
import SelectPhoneCountry from "@/app/ui/views/shipment/booking/component/select-phone-country.vue";
import { mount, VueWrapper } from "@vue/test-utils";

describe("Test Modal Error Balance", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(ModalErrorBalance, {
      props: {
        modelValue: true,
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Modal Error Balance", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain("Saldo Anda Dibawah Limit !");
    expect(wrapper.text()).toContain(
      "Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman."
    );
  });

  it("should close modal error balance", () => {
    wrapper.vm.onCloseModalErrorBalance();
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined();
  });
});

describe("Test Modal Error Not Allow Edit", () => {
  const mockRouter = {
    push: jest.fn((value) => value),
  };
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(ModalErrorNotAllowEdit, {
      props: {
        show: true,
      },
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Modal Error Not Allow Edit", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain(
      "Akun Anda tidak dapat melakukan perubahan"
    );
    expect(wrapper.text()).toContain("Silahkan hubungi");
    expect(wrapper.text()).toContain("Customer Service");
    expect(wrapper.text()).toContain("untuk permintaan perubahan.");
  });

  it("should submit", () => {
    wrapper.vm.onSubmit();
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking");
  });
});

describe("Test Select phone country", () => {
  const mockProps = {
    code: "",
  };
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(SelectPhoneCountry, {
      props: mockProps,
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Select phone country", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should set value country", () => {
    wrapper.vm.setValueCountry({
      code: "",
      flag: "",
    });
    expect(wrapper.emitted().setErrorPhoneCode).toBeDefined();
    expect(wrapper.emitted().setPhoneCode).toBeDefined();
    expect(wrapper.emitted().setPhoneFlag).toBeDefined();
    expect(wrapper.emitted().checkFocus).toBeDefined();
  });

  it("should validate phone", () => {
    wrapper.vm.validatePhone("628999999999", "+62");
    wrapper.vm.validatePhone("0899999999999999");
    expect(wrapper.emitted().setPhone).toBeDefined();
  });

  it("should filter country", () => {
    wrapper.vm.onFilterCountry("+62");
    wrapper.vm.onFilterCountry("+622");
    expect(wrapper.emitted().setPhoneFlag).toBeDefined();
    expect(wrapper.emitted().setErrorPhoneCode).toBeDefined();
  });

  it("should format number", () => {
    expect(wrapper.vm.formatNumber("+6222222")).toBe("6222222");
  });

  it("should set field index", () => {
    wrapper.vm.setFieldIndex();
    expect(wrapper.emitted().setFieldIndex).toBeDefined();
  });

  it("should paste text", () => {
    wrapper.vm.pasteText();
    expect(wrapper.emitted().setPhone).toBeDefined();
  });
});
