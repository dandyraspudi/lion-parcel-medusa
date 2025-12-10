import { shallowMount, VueWrapper } from "@vue/test-utils";
import Header from "@/app/ui/components/header-v2/index.vue";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { AccountController } from "@/app/ui/controllers/AccountController";

describe("Test Header V2 Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(Header,{
      global: {
        mocks: {
          $t: jest.fn()
        },
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render header v2 component successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct isShowListClient value", () => {
    expect(wrapper.vm.isShowListClient).toBeFalsy();
  });

  test("should return correct clientPartnerData value", () => {
    expect(wrapper.vm.clientPartnerData).toBe(ClientController.clientPartnerData);
  });

  test("should return correct isLoadingClientPartner value", () => {
    expect(wrapper.vm.isLoadingClientPartner).toBe(ClientController.isLoading);
  });

  test("should set isFilterShow when call setFilterShow", () => {
    wrapper.vm.setFilterShow(true);
    expect(wrapper.vm.isFilterShow).toBeTruthy();
  });

  test("should set form client value when call onChangeClient", () => {
    wrapper.vm.onChangeClient("client");
    expect(wrapper.vm.form.client).toBe("client");
  });

  test("should set form commodity value when call onChangeCommodity", () => {
    const value = {
      commodity_name: "All Commodity", 
      commodity_id: "all"
    };
    wrapper.vm.onChangeCommodity(value);
    expect(JSON.stringify(wrapper.vm.form.commodity)).toBe(JSON.stringify(value));
  });

  test("should update weight value when call onChangeWeight", () => {
    wrapper.vm.onChangeWeight(1);
    expect(wrapper.vm.form.weight).toBe(1);
  });

  test("should update length, width, height value when call onChangeDimension", () => {
    wrapper.vm.onChangeDimension({
      length: 30,
      width: 20,
      height: 10
    });
    expect(wrapper.vm.form.length).toBe(30);
    expect(wrapper.vm.form.width).toBe(20);
    expect(wrapper.vm.form.height).toBe(10);
  });

  test("should emit reset when call onReset", () => {
    wrapper.vm.onReset();
    expect(JSON.stringify(wrapper.emitted().reset)).toBe(JSON.stringify([[]]));
  });

  test("should emit filter when call onFilter", () => {
    wrapper.vm.onFilter();
    expect(JSON.stringify(wrapper.emitted().filter)).toBe(JSON.stringify([[]]));
  });

  test("should emit onButtonRight when call onButtonRight", () => {
    wrapper.vm.onButtonRight();
    expect(JSON.stringify(wrapper.emitted().onButtonRight)).toBe(JSON.stringify([[]]));
  });

  test("should format and change input price", () => {
    expect(wrapper.vm.formatInputPrice("1000")).toEqual("1.000");
    wrapper.vm.onChangePrice("1.000")
    expect((wrapper.emitted()["update:price"][0] as any)[0]).toEqual(1000)
  });
});
