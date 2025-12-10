import { shallowMount, VueWrapper } from "@vue/test-utils";
import BankSection from "@/app/ui/views/sales/clients/client-registration/component/bank-section.vue";
import {setAddBank} from "../../../../mocks/controllers/client-registration-controller";

describe("Test Client Registration", () => {
  let wrapper: VueWrapper<any>;
  let type = "registration";
  let isClearDefault = true;
  beforeEach(() => {
    wrapper = shallowMount(BankSection, {
      props: {
        type,
        isClearDefault
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();

    // set type for next test
    type = "edit"
    isClearDefault = false;
  });

  it("should add bank", () => {
    wrapper.vm.onAddBank();
    expect(setAddBank).toHaveBeenCalledWith(true);
  });
});
