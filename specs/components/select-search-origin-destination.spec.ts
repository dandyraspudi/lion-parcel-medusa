import { shallowMount, VueWrapper } from "@vue/test-utils";
import SelectSearchOriginDestination from "@/app/ui/components/select-search-origin-destination/index.vue";

describe("Test Select Search Origin Destination", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(SelectSearchOriginDestination, {
      props: {
        isDisabled: true,
        format: (e: any) => e
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render select origin destination successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct isClickChevron value", () => {
    expect(wrapper.vm.isClickChevron).toBeFalsy();
  });

  test("should return undefined when call isClickChevron and isDisabled is false, isOpenSearch and onCloseSearch is undefined", () => {
    const wrapper = shallowMount(SelectSearchOriginDestination, {
      props: {
        isDisabled: false,
      }
    });
    expect(wrapper.vm.isClickChevron).toBeUndefined();
  });
});