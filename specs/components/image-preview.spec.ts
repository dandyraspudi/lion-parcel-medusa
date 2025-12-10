import ImagePreview from "@/app/ui/components/image-preview/index.vue";
import { shallowMount } from "@vue/test-utils";
describe("Test Image Preview", () => {
  let isCustom = false;
  window.open = jest.fn();
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  const data = [
    {
      image: "banner.png",
      url: "https://dev-genesis.lionparcel.com"
    },
    {
      image: "https://dev-genesis.lionparcel.com/img/logo-genesis.9dfacf55.svg",
      url: "dev-genesis.lionparcel.com"
    }
  ];
  const factory = () =>
    shallowMount(ImagePreview, {
      props: {
        data,
        isCustom,
        modelValue: true
      },
      attachTo: elem
    });

  it("should render ImagePreview with props", async () => {
    const wrapper = factory();
    const images = wrapper.findAll("img");
    expect(images[1].attributes().src).toBe(data[0].image);
    expect(images[2].attributes().src).toBe(data[1].image);
  });

  it("should emit close ImagePreview", async () => {
    const wrapper = factory();
    await wrapper.trigger("keydown", {
      key: "Escape"
    });
    wrapper.unmount();
    expect(wrapper.emitted().close).toBeDefined();
  });

  it("should open window url when click image", () => {
    isCustom = true;
    const wrapper = factory();
    wrapper.vm.onClickImage(data[0].url);
    wrapper.vm.onClickImage(data[1].url);
    wrapper.vm.onClickImage(data[2].url);
    expect(window.open).toHaveBeenCalled();
  });
});
