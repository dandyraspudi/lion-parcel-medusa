import Detail from "@/app/ui/views/incoming-process/handover/component/detail.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { mockRouter } from "../../../mocks/general";
import { getDetailHandover } from "../../../mocks/controllers/handover-controller";
import { HandoverController } from "@/app/ui/controllers/HandoverController";
import { HandoverDetail, HandoverSttResult } from "@/domain/entities/Handover";
import { AccountController } from "@/app/ui/controllers/AccountController";

describe("Test handover detail", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });

  jest.useFakeTimers();

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  HandoverController.detailHandover = new HandoverDetail({
    stt: [new HandoverSttResult("", "", "", "1", "cgk", "", "", "", "", 1, 1, 1, 1, [], "", "")]
  })

  it("should render handover detail", () => {
    expect(wrapper.vm).toBeDefined();
    expect(getDetailHandover).toHaveBeenCalled()
  });
  
  it("should go back", () => {
    AccountController.accountData.account_type = "partner"
    AccountController.accountData.account_type_detail.type = "console"
    wrapper = factory()
    wrapper.vm.goBack()
    expect(mockRouter.push).toHaveBeenCalled()
  });
  
  it("should print", async () => {
    await wrapper.vm.print("basic")
    AccountController.accountData.account_type = ""
    wrapper = factory()
    await wrapper.vm.print("summary")
    expect(wrapper.vm.roleAccount).toEqual("internal")
  });
});
