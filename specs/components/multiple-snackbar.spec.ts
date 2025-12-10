import CustomToastMessageVue from "@/app/ui/components/multiple-snackbar/CustomToastMessage.vue";
import MultipleSnackbar from "@/app/ui/components/multiple-snackbar/index.vue";
import { VueWrapper, shallowMount } from "@vue/test-utils";
import { mockRouter } from "../mocks/general";


describe("Test Multiple Snackbar", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => shallowMount(MultipleSnackbar);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Multiple Snackbar", () =>{
    expect(wrapper).toBeTruthy()
    expect(wrapper.vm.dataSnackbar.length).toBe(4)
  })
  it("should show multiple", () =>{
    const mockToast = jest.fn()
    wrapper.vm.$toast = {
      add: mockToast
    }
    wrapper.vm.showMultiple()
    expect(mockToast).toHaveBeenCalled()
  })
})
