import { shallowMount, VueWrapper } from "@vue/test-utils";
import CalculationTiers from "@/app/ui/views/pricing/commodity-surcharge/component/components/calculation-tiers.vue";

describe("Test calculation tiers commodity surcharge ", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    jest.resetModules();
    wrapper = shallowMount(CalculationTiers);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render calculation tiers", () => {
    expect(wrapper.vm.formatPrice).toBeDefined();
    expect(wrapper.vm.formatDecimal).toBeDefined();
    expect(wrapper.vm.addTier).toBeDefined();
    expect(wrapper.vm.removeTier).toBeDefined();
    expect(wrapper.vm.parseToNumber).toBeDefined();
    expect(wrapper.vm.isErrorTierStartEnd).toBeDefined();
    expect(wrapper.vm.convertTier).toBeDefined();
    expect(wrapper.vm.isErrorStartIntersection).toBeDefined();
    expect(wrapper.vm.isErrorEndIntersection).toBeDefined();
    expect(wrapper.vm.isIntersect).toBeDefined();
    expect(wrapper.vm.isCalculationTierValid).toBeDefined();
    expect(wrapper).toBeTruthy();
  });

  it("it should stop two digit after comma (2 digits)", () => {
    wrapper.vm.digitAftercomma("89,90")
    expect(wrapper.vm.digitAftercomma("89,90")).toBe("5")
  })

  it("it should stop two digit after comma (1 digits)", () => {
    wrapper.vm.digitAftercomma("89,9")
    expect(wrapper.vm.digitAftercomma("89,9")).toBe("")
  })

  it("it should stop two digit after comma (0 digits)", () => {
    wrapper.vm.digitAftercomma("89")
    expect(wrapper.vm.digitAftercomma("89")).toBe("")
  })
});
