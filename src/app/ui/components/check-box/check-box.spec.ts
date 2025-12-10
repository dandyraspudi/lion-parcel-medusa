import { shallowMount } from "@vue/test-utils";
import CheckBox from "./index.vue";
import { nextTick } from "vue";

describe("component CheckBox/index.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(CheckBox, {
      props: {
        item: {},
        keyName: "",
        index: 0,
        length: 1,
        isSelected: () => false,
        onChooseSelect: () => {}
      }
    });
    await nextTick();

    expect(wrapper.find("svg").exists()).toBe(true);
    expect(wrapper.find("path[fill='#e0e0e0']").exists()).toBe(true);
    expect(wrapper.find(".text-black-lp-200").exists()).toBe(true);
  });

  it("should render selected state correctly", async () => {
    const props = {
      item: { name: "test item" },
      keyName: "name",
      index: 0,
      length: 2,
      isSelected: () => true,
      onChooseSelect: () => {}
    };

    const wrapper = shallowMount(CheckBox, {
      props
    });
    await nextTick();

    expect(wrapper.find("path[fill='#B82025']").exists()).toBe(true);
    expect(wrapper.find(".text-red-lp-100").exists()).toBe(true);
    expect(wrapper.text()).toContain(props.item[props.keyName]);
  });

  it("should handle different item formats", async () => {
    const stringItem = "test string";
    const props = {
      item: stringItem,
      keyName: "",
      index: 0,
      length: 1,
      isSelected: () => false,
      onChooseSelect: () => {}
    };

    const wrapper = shallowMount(CheckBox, {
      props
    });
    await nextTick();

    expect(wrapper.text()).toContain(stringItem);
  });

  it("should apply correct padding based on index and length", async () => {
    const props = {
      item: {},
      keyName: "",
      index: 2,
      length: 3,
      isSelected: () => false,
      onChooseSelect: () => {}
    };

    const wrapper = shallowMount(CheckBox, {
      props
    });
    await nextTick();

    expect(wrapper.find(".pb-2").exists()).toBe(true);
  });

  it("should trigger onChooseSelect when clicked", async () => {
    const props = {
      item: { id: 1 },
      keyName: "id",
      index: 0,
      length: 1,
      isSelected: () => false,
      onChooseSelect: jest.fn()
    };

    const wrapper = shallowMount(CheckBox, {
      props
    });

    await wrapper.trigger("click");
    expect(props.onChooseSelect).toHaveBeenCalledWith(props.item);
  });

  it("should handle complex objects with nested properties", async () => {
    const props = {
      item: { 
        details: { 
          name: "nested item" 
        }
      },
      keyName: "details.name",
      index: 0,
      length: 1,
      isSelected: () => false,
      onChooseSelect: () => {}
    };

    const wrapper = shallowMount(CheckBox, {
      props
    });
    await nextTick();

    expect(wrapper.find(".text-12px").exists()).toBe(true);
    expect(wrapper.find(".xxl\\:text-14px").exists()).toBe(true);
  });
});