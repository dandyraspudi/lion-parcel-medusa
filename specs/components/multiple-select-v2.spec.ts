import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import MultipleSelectV2 from "@/app/ui/components/multiple-select-v2/index.vue";

describe("Test Multiple Select V2 Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectV2, {
      props: {
        modelValue: [
          {
              "type": "publish_rate",
              "name": "Publish Rate"
          },
          {
              "name": "Origin District Rate",
              "type": "origin_district_rate"
          },
          {
              "name": "Shipping Surcharge",
              "type": "shipping_surcharge"
          }
        ],
        keyValue: "type",
        options: [
          {
            "type": "publish_rate",
            "name": "Publish Rate"
          },
          {
              "name": "Origin District Rate",
              "type": "origin_district_rate"
          },
          {
              "name": "Shipping Surcharge",
              "type": "shipping_surcharge"
          }
        ],
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render multiple select v2 successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set isOpenMenu value when call onOpenSelect", () => {
    wrapper.vm.onOpenSelect(false);
    expect(wrapper.vm.isOpenMenu).toBeFalsy();
  });

  test("should return correct selectedItemsName value", () => {
    expect(wrapper.vm.selectedItemsName).toBe("Publish Rate, Origin District Rate, Shipping Surcharge");
  });

  test("should emit focus when call onOpenSelect and value is true", () => {
    wrapper.vm.onOpenSelect(true);
    expect(JSON.stringify(wrapper.emitted().focus)).toBe(JSON.stringify([[""]]));
    expect(wrapper.vm.isOpenMenu).toBeTruthy();
  });

  test("should return correct dataOptions value when serverside is true and data is empty", () => {
    const dataOptions = [
      {
          "type": "publish_rate",
          "name": "Publish Rate"
      },
      {
          "name": "Origin District Rate",
          "type": "origin_district_rate"
      },
      {
          "name": "Shipping Surcharge",
          "type": "shipping_surcharge"
      }
    ];
    expect(JSON.stringify(wrapper.vm.dataOptions)).toBe(JSON.stringify(dataOptions));
  });

  test("should return correct dataOptions value when serverside is false and data is empty", () => {
    const options = [
      {
          "type": "publish_rate",
          "name": "Publish Rate"
      },
    ];
    const factory = () => mount(MultipleSelectV2, {
      props: {
        serverSide: false,
        options 
      }
    });
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.dataOptions)).toBe(JSON.stringify(options));
  });

  test("should emit filter value with filterSearch when call onSearch", () => {
    wrapper.vm.filterSearch = "search";
    wrapper.vm.onSearch();
    expect(JSON.stringify(wrapper.emitted().filter)).toBe(JSON.stringify([["search"]]));
  });

  test("should return correct isSelected value", () => {
    const item = {
      "type": "publish_rate",
      "name": "Publish Rate"
    };
    expect(JSON.stringify(wrapper.vm.isSelected(item))).toBe(JSON.stringify(item));
  });

  test("should return correct onChooseSelect value", () => {
    const item = {
      "type": "publish_rate",
      "name": "Publish Rate"
    };
    expect(JSON.stringify(wrapper.vm.onChooseSelect(item))).toBeUndefined();
  });

  test("should emit change when call onChooseAll when modelValue is empty", () => {
    const modelValue = [
      {
          "type": "publish_rate",
          "name": "Publish Rate"
      },
      {
          "name": "Origin District Rate",
          "type": "origin_district_rate"
      },
      {
          "name": "Shipping Surcharge",
          "type": "shipping_surcharge"
      }
    ];
    wrapper.vm.onChooseAll();
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[modelValue]]));
  });

  test("should emit change when call onChooseAll when modelValue is empty", () => {
    const factory = () => mount(MultipleSelectV2, {
      props: {
        serverSide: false,
        allEnabled: true,
      }
    });
    const wrapper = factory();
    wrapper.vm.onChooseAll();
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[[]]]));
  });

  test("should clear change and reset data when call onReset", () => {
    wrapper.vm.onReset();
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[[]]]));
    expect(JSON.stringify(wrapper.emitted().reset)).toBe(JSON.stringify([[""]]));
  });
});
