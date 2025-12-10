import CMSBanner from "@/app/ui/views/cms-banner/index.vue";
import Select from "@/app/ui/components/select/index.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";

describe("Test cms banner", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName,
    });
  };
  const $router = {
    push: jest.fn(),
  };
  CMSBannerController.getBannerList = jest.fn().mockResolvedValue({
    data: [
      {
        id: "",
        name: "",
        formatStartDate: "",
        formatEndDate: "",
        status: "",
      },
    ],
    pagination: {
      page: 1,
      limit: 10,
    },
  });
  const wrapper = mount(CMSBanner, {
    global: {
      stubs: {
        "lp-button": true,
      },
      mocks: {
        $router,
      },
    },
  });
  it("should render cms banner page", () => {
    expect(wrapper).toBeDefined();
  });
  it("should go to create", async () => {
    await wrapper.findComponent("lp-button-stub").trigger("click");
    expect($router.push).toHaveBeenCalled();
  });
  it("should set request search on input search", async () => {
    const inputSearch = wrapper.find("input");
    await inputSearch.setValue("search");
    await inputSearch.trigger("input");
    expect(wrapper.vm.bannerApiList.request.search).toBe("search");
  });
  it("should set statusSelect when select", async () => {
    CMSBannerController.getBannerList = jest
      .fn()
      .mockRejectedValue({ error: "error" });
    const select = wrapper.findComponent(Select);
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });
  it("should go to detail", async () => {
    const wrapper = shallowMount(CMSBanner, {
      global: {
        mocks: {
          $router,
        },
      },
    });
    await wrapper.findComponent("table-stub").trigger("click");
    expect($router.push).toHaveBeenCalled();
  });
});
