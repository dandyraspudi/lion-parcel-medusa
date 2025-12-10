import ImagePreviewForum from "@/app/ui/components/image-preview-forum/index.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Test Image Preview Forum", () => {
  let wrapper: VueWrapper<any>;
  const mockProps = {
    modelValue: true,
    data: ["mock"],
    isCustom: false,
  };
  const factory = () =>
    mount(ImagePreviewForum, {
      props: mockProps,
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Image Preview Forum", () => {
    jest.spyOn(window.screen, "height", "get").mockReturnValue(1000);
    MainAppController.screenSize = window.screen;
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.newData.toString()).toEqual(mockProps.data.toString());
    mockProps.isCustom = true;
    mockProps.data = ["mock1", "mock2"];
    wrapper = factory();
    expect(wrapper.vm.newData.toString()).toEqual(mockProps.data.toString());
    expect(wrapper.vm.maxHeightDefault).toEqual(833.3333333333334);
  });

  it("should emit close", () => {
    wrapper.vm.onClose();
    expect(wrapper.emitted()["update:modelValue"]).toBeTruthy();
    expect(wrapper.emitted()["close"]).toBeTruthy();
  });

  it("should format source image", () => {
    expect(wrapper.vm.formatSourceImage("https://test.com")).toEqual(
      "https://test.com"
    );
    expect(wrapper.vm.formatSourceImage("logo-genesis.png")).toEqual(
      require(`@/app/ui/assets/images/logo-genesis.png`)
    );
  });

  it("should call window open onclick image", () => {
    const mockWindowOpen = jest.fn();
    window.open = mockWindowOpen;
    wrapper.vm.onClickImage("");
    wrapper.vm.onClickImage("https://test.com");
    wrapper.vm.onClickImage("test.com");
    expect(mockWindowOpen).toHaveBeenCalled();
  });
});
