import NestedCheckbox from "@/app/ui/components/nested-checkbox/index.vue";
import { NestedCheckboxItem } from "@/domain/entities/MainApp";
import { VueWrapper, mount } from "@vue/test-utils";
describe("Test Nested Checkbox", () => {
  let wrapper: VueWrapper<any>;
  const mockProps = {
    parent: new NestedCheckboxItem(),
    childItems: [new NestedCheckboxItem()]
  }
  const factory = () =>
    mount(NestedCheckbox, {
      props: mockProps
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Nested Checkbox", () =>{
    expect(wrapper).toBeTruthy()
  })

  it("should update parent value", () =>{
    wrapper.vm.parentCheckboxChecked = true
    wrapper.vm.onParentUpdated()
    expect(wrapper.vm.childCheckboxes[0].value).toBeTruthy()
    expect(wrapper.emitted().parentUpdated).toBeTruthy()
  })

  it("should update child value", () =>{
    wrapper.vm.childCheckboxes[0].value = true
    wrapper.vm.onChildUpdated()
    expect(wrapper.vm.parentCheckboxChecked).toBeTruthy()
    expect(wrapper.emitted().childUpdated).toBeTruthy()
  })
})
