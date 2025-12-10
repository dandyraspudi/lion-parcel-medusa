import { shallowMount } from "@vue/test-utils";
import CardSelector from "./index.vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component CardSelector/index.vue", () => {

  it("renders options correctly", async () => {
    const options = [
      { value: 1, label: "Option 1", description: "Description 1" },
      { value: 2, label: "Option 2", description: "Description 2" }
    ];
    const wrapper = shallowMount(CardSelector, {
      props: {
        modelValue: 1,
        options
      }
    });

    const optionElements = wrapper.findAll('.text-16px');
    expect(optionElements.length).toBe(2);
    expect(optionElements[0].text()).toContain("Option 1");
    expect(wrapper.findAll('.text-12px')[0].text()).toContain("Description 1");
  });

  it("handles option selection", async () => {
    const options = [
      { value: 1, label: "Option 1", description: "Description 1" }
    ];
    const wrapper = shallowMount(CardSelector, {
      props: {
        modelValue: null,
        options
      }
    });

    await wrapper.find('.w-full.px-4').trigger('click');
    
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([1]);
    expect(wrapper.emitted('input')![0]).toEqual([1]);
  });

  it("applies selected styling", async () => {
    const options = [
      { value: 1, label: "Option 1", description: "Description 1" }
    ];
    const wrapper = shallowMount(CardSelector, {
      props: {
        modelValue: 1,
        options
      }
    });

    expect(wrapper.find('.border-red-lp-100').exists()).toBe(true);
    expect(wrapper.find('.text-red-lp-100').exists()).toBe(true);
  });

  it("handles disabled options", async () => {
    const options = [
      { value: 1, label: "Option 1", description: "Description 1", status: "active" },
      { value: 2, label: "Option 2", description: "Description 2", status: "inactive" }
    ];
    const wrapper = shallowMount(CardSelector, {
      props: {
        modelValue: null,
        options,
        disabledKey: "status",
        disabledValue: "active"
      }
    });

    const disabledOption = wrapper.findAll('.w-full.px-4')[1];
    await disabledOption.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
    expect(wrapper.find('.opacity-70').exists()).toBe(true);
    expect(wrapper.find('.cursor-not-allowed').exists()).toBe(true);
  });

  it("updates on v-model change", async () => {
    const options = [
      { value: 1, label: "Option 1", description: "Description 1" },
      { value: 2, label: "Option 2", description: "Description 2" }
    ];
    const wrapper = shallowMount(CardSelector, {
      props: {
        modelValue: 1,
        options
      }
    });

    await wrapper.setProps({ modelValue: 2 });
    
    expect(wrapper.findAll('.text-red-lp-100')[0].text()).toContain("Option 2");
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});