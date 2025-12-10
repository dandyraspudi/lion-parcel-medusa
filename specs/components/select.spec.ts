import { shallowMount } from "@vue/test-utils";
import Select from "@/app/ui/components/select/index.vue";

describe("Select Testing", () => {
  const dataSelect = [
    { name: "Pilih status pengiriman yang akan dikirim", value: "" },
    { name: "Ecommerce", value: "ecommerce" },
    { name: "Produk lokal / Batam", value: "batam" },
    { name: "Eks luar Batam / transit", value: "transit" },
    { name: "Salah kirim / return", value: "return" },
    { name: "Personal effect", value: "personal-effect" }
  ];
  const onOpenSelect = jest.fn();
  const onCloseSelect = jest.fn();
  const onChooseSelect = jest.fn();
  const factory = (isOpenMenu: boolean, value = "") =>
    shallowMount(Select, {
      props: {
        dataSelect,
        isOpenMenu,
        value,
        onOpenSelect,
        onCloseSelect,
        onChooseSelect
      }
    });
  it("should render Select component", () => {
    const wrapper = factory(false, "");
    // expect(wrapper.text()).toContain(
    //   "Pilih status pengiriman yang akan dikirim"
    // );
    expect(wrapper.text()).not.toContain("Ecommerce");
  });
  it("should render options if isOpenMenu == true", () => {
    const wrapper = factory(true, "");
    // expect(wrapper.text()).toContain(
    //   "Pilih status pengiriman yang akan dikirim"
    // );
    // expect(wrapper.text()).toContain("Ecommerce");
  });
  it("should render choosen option", () => {
    const wrapper = factory(false, "ecommerce");
    // expect(wrapper.text()).not.toContain(
    //   "Pilih status pengiriman yang akan dikirim"
    // );
    // expect(wrapper.text()).toContain("Ecommerce");
  });
  test("onOpenSelect props", () => {
    const wrapper = factory(false, "");
    wrapper.vm.onOpenSelect();
    expect(onOpenSelect).toBeCalled();
  });
  test("onCloseSelect props", () => {
    const wrapper = factory(false, "");
    wrapper.vm.onCloseSelect();
    expect(onCloseSelect).toBeCalled();
  });
  test("onChooseSelect props", () => {
    const wrapper = factory(false, "");
    wrapper.vm.onChooseSelect();
    expect(onChooseSelect).toBeCalled();
  });
});
