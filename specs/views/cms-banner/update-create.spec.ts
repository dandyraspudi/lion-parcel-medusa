import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import UpdateCreateCMSBanner from "@/app/ui/views/cms-banner/update-create/index.vue";
import Toggle from "@/app/ui/components/toggle/index.vue";
import Modal from "@/app/ui/components/modal/index.vue";
import { mount } from "@vue/test-utils";

describe("Test UpdateCreateCMSBanner", () => {
  CMSBannerController.createBannerConfig = jest.fn().mockResolvedValue({});
  CMSBannerController.updateBannerConfig = jest.fn().mockResolvedValue({});
  MainAppController.showErrorMessage = jest.fn();
  CMSBannerController.getBannerDetail = jest.fn().mockResolvedValue({
    name: "name",
    target: ["target"],
    priority: 1,
    image: "image"
  });
  const $route = {
    path: "/cms-banner/create",
    params: {
      id: 12
    }
  };
  const $router = {
    back: jest.fn()
  };
  const factory = () =>
    mount(UpdateCreateCMSBanner, {
      global: {
        mocks: {
          $route,
          $router
        },
        stubs: {
          Toggle
        }
      }
    });
  it("should render UpdateCreateCMSBanner", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });
  it("should set pageType to update", () => {
    $route.path = "/cms-banner/12/edit";
    const wrapper = factory();
    expect(wrapper.vm.pageType).toBe("update");
  });
  it("should set invalidImage when upload file without file", () => {
    const wrapper = mount(UpdateCreateCMSBanner, {
      global: {
        mocks: {
          $route
        },
        stubs: {
          UploadFile: true
        }
      }
    });
    wrapper.findComponent("upload-file-stub").vm.$emit("change");
    expect(wrapper.vm.isInvalidImage).toBeTruthy();
  });
  it("should submit form on create", () => {
    $route.path = "/cms-banner/create";
    const wrapper = factory();
    wrapper.vm.onSubmit();
    expect(CMSBannerController.createBannerConfig).toHaveBeenCalled();
    CMSBannerController.createBannerConfig = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper.vm.onSubmit();
  });
  it("should submit form on update", () => {
    CMSBannerController.getBannerDetail = jest
      .fn()
      .mockRejectedValue({ error: "error" });
    $route.path = "/cms-banner/12/edit";
    const wrapper = factory();
    wrapper.vm.onSubmit();
    expect(CMSBannerController.updateBannerConfig).toHaveBeenCalled();
    CMSBannerController.updateBannerConfig = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper.vm.detailData.isActive = false;
    wrapper.vm.onSubmit();
  });
  it("should goBack when route not validate", () => {
    $route.path = "/test";
    factory();
    expect($router.back).toHaveBeenCalled();
  });
  it("should setPeriodeStart on create", () => {
    $route.path = "/cms-banner/create";
    const wrapper = factory();
    const startDate = new Date(new Date().setHours(0, 0, 0, 0));
    wrapper.vm.setPeriodeStart(startDate);
    expect(wrapper.vm.detailData.startDate.toString()).toBe(
      startDate.toString()
    );
  });
  it("should setPeriodeStart on update", () => {
    $route.path = "/cms-banner/12/edit";
    const wrapper = factory();
    wrapper.vm.detailData.status = "active";
    const startDate = new Date(new Date().setHours(0, 0, 0, 0));
    wrapper.vm.setPeriodeStart(startDate);
    expect(wrapper.vm.invalidStartDate).toBeFalsy();
    expect(wrapper.vm.detailData.startDate.toString()).toBe(
      startDate.toString()
    );
  });
  it("should set invalidStartDate when startDate < detailData.startDate on update", () => {
    const wrapper = factory();
    const startDate = new Date(new Date().setDate(new Date().getDate() - 1));
    wrapper.vm.setPeriodeStart(startDate);
    expect(wrapper.vm.invalidStartDate).toBeTruthy();
  });
  it("should setPeriodeEnd", () => {
    const wrapper = factory();
    const endDate = new Date(
      new Date(new Date().setHours(0, 0, 0, 0)).setDate(
        new Date().getDate() + 2
      )
    );
    wrapper.vm.setPeriodeEnd(endDate);
    expect(wrapper.vm.detailData.endDate.toString()).toBe(endDate.toString());
  });
  it("should resetImageBanner", () => {
    const wrapper = factory();
    wrapper.vm.resetImageBanner();
    expect(wrapper.vm.detailData.image).toBe("");
    expect(wrapper.vm.archiveFile).toBe("");
  });
  it("should toggle status when toggle changed", async () => {
    const wrapper = factory();
    await wrapper.find(".toggle-switch").trigger("click");
    expect(wrapper.vm.detailData.isActive).toBeFalsy();
  });
  it("should close success modal", async () => {
    const wrapper = factory();
    await wrapper
      .findComponent(Modal)
      .find("button")
      .trigger("click");
    expect(wrapper.vm.openSuccess).toBeFalsy();
    expect($router.back).toHaveBeenCalled();
  });
});
