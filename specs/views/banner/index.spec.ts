import { mount } from "@vue/test-utils";
import Banner from "@/app/ui/views/banner/index.vue";
import formatDateWithDay from "@/app/infrastructures/misc/common-library/FormatDateWithDay";
import { getBannerList } from "../../mocks/controllers/banner-controller";
import { showErrorMessage } from "../../mocks/controllers/main-app-controller";

describe("test banner", () => {
  const factory = () => mount(Banner);

  test("should it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.getBanners).toBeDefined();
    expect(wrapper.vm.announcementData).toBeDefined();
    expect(wrapper.vm.maxHeight).toBeDefined();
  });

  test("it should get banner", async () => {
    const wrapper = factory();
    wrapper.vm.getBanners();

    try {
      expect(wrapper.vm.isLoading).toBe(true);
      expect(getBannerList).toBeCalled();
    } catch (error) {
      expect(showErrorMessage).toBeCalled();
    }
  });

  test("should return expired date", () => {
    const wrapper = factory();
    const condition1 = wrapper.vm.expiredDate("2022-12-01", "");
    expect(condition1).toBe(true);
    const condition2 = wrapper.vm.expiredDate("2022-12-01", "2030-01-01");
    expect(condition2).toBe(true);
    const condition3 = wrapper.vm.expiredDate("", "");
    expect(condition3).toBe(false);
  });

  test("should hidden banner", () => {
    const wrapper = factory();
    wrapper.vm.onHidden();
    expect(wrapper.vm.isBanner).toBeFalsy();
  });

  test("should formated date", () => {
    const date = "2022-12-01";
    const wrapper = factory();
    wrapper.vm.formatDate(date);
    expect(formatDateWithDay(date)).toBe("Thursday, 01 December 2022");
  });
});
