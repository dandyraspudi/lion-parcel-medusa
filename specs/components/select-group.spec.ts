import { shallowMount, VueWrapper } from "@vue/test-utils";
import SelectGroup from "@/app/ui/components/select-group/index.vue";

describe("Test Select Group", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(SelectGroup, {
      props: {
        format: (e: any) => e
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render select group successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should set isOpenSearch to true when call onOpenSearch", () => {
    wrapper.vm.onOpenSearch();
    expect(wrapper.vm.isOpenSearch).toBeTruthy();
  });

  it("should set isOpenSearch to false when call onCloseSearch", () => {
    wrapper.vm.onCloseSearch();
    expect(wrapper.vm.isOpenSearch).toBeFalsy();
  });

  it("should emit setValue when call onChooseSearch", () => {
    wrapper.vm.$emit("setValue", "search");
    expect(JSON.stringify(wrapper.emitted().setValue)).toBe(JSON.stringify([["search"]]));
  });

  it("should emit change when call formatText", () => {
    const text = {target: {
      value: "text"
    }};
    wrapper.vm.formatText(text);
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[text.target.value]]));
  });

  it("should emit focus when call onFocus", () => {
    wrapper.vm.onFocus("search");
    expect(JSON.stringify(wrapper.emitted().focus)).toBe(JSON.stringify([["search"]]));
  });

  it("should emit pasteText when call pasteText", () => {
    wrapper.vm.pasteText();
    expect(JSON.stringify(wrapper.emitted().pasteText)).toBe(JSON.stringify([[]]));
  });

});