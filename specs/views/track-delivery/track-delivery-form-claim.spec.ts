import { ClaimController } from "@/app/ui/controllers/ClaimController";
import FormClaim from "@/app/ui/views/track-delivery/delivery-tab/components/form-claim.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Test form claim", () => {
  let wrapper: VueWrapper<any>;
  const mockProps = {
    modelValue: true,
    type: "paket-kiriman-anda",
  };
  const factory = () =>
    mount(FormClaim, {
      props: mockProps,
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render form claim", () => {
    expect(wrapper.text()).toContain("Ajukan Klaim");
  });

  it("should select claimer", () => {
    mockProps.type = "paket-untuk-anda";
    wrapper.vm.onSelectClaimer("sender");
    expect(wrapper.vm.claimer).toEqual("sender");
  });

  it("should select claimer type", () => {
    wrapper.vm.onSelectClaimerType("OVERDUE");
    expect(wrapper.vm.claimerType).toEqual("OVERDUE");
  });

  it("should set isComplete", () => {
    wrapper.vm.onComplete();
    expect(wrapper.vm.isComplete).toBeTruthy();
  });

  it("should create claim", async () => {
    // failed create claim
    ClaimController.createClaim = jest.fn().mockRejectedValue(new Error());
    await wrapper.vm.onClaim();
    expect(wrapper.vm.isSuccess).toBeFalsy();
    expect(wrapper.vm.isFailed).toBeTruthy();

    // success create claim
    ClaimController.createClaim = jest.fn().mockResolvedValue(true);
    wrapper = factory();
    await wrapper.vm.onClaim();
    expect(wrapper.vm.isSuccess).toBeTruthy();
    expect(wrapper.vm.isFailed).toBeFalsy();
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined();
  });

  it("should close dialog", async () => {
    wrapper.vm.onClose();
    expect(wrapper.vm.isFailed).toBeFalsy();
    await wrapper.vm.onClaim();
    wrapper.vm.onClose();
    expect(wrapper.vm.isComplete).toBeFalsy();
    expect(wrapper.vm.isSuccess).toBeFalsy();
    expect(wrapper.emitted().refresh).toBeTruthy();
  });
});
