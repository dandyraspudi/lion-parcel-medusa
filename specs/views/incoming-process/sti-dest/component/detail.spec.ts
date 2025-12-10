/* eslint-disable @typescript-eslint/camelcase */
import { AccountController } from "@/app/ui/controllers/AccountController";
import DetailSTIDest from "@/app/ui/views/incoming-process/sti-dest/component/detail.vue";
import { AccountEntities } from "@/domain/entities/Account";
import { mount, VueWrapper } from "@vue/test-utils";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test Detail STI Dest", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(DetailSTIDest, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    AccountController.accountData = new AccountEntities({
      account_type: "partner"
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.title).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.convertCreatedAt).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/");
  });
  test("on print", async () => {
    await wrapper.vm.print("summary");
    expect(wrapper.vm.roleAccount).toBeDefined();
  });
});
